#include "seekfree_can.h"
#include "seekfree_photoelectricity.h"
#include <cassert>
#include <deque>

TestSerial Serial;
ESP32C3_CAN esp32c3_can;
static std::deque<twai_message_t> incoming;
static int failedCommand = -1;
static int address = 0x30;
static bool powered = false;
static bool rxAlert = false;

void pinMode(int pin, int mode) { assert(pin == 48 && mode == OUTPUT); }
void digitalWrite(int pin, int level) {
    assert(pin == 48);
    powered = level == HIGH;
    if (!powered) address = 0x30;
}
void delay(unsigned) {}
int twai_driver_install(const twai_general_config_t*, const twai_timing_config_t*, const twai_filter_config_t*) { return ESP_OK; }
int twai_start() { return ESP_OK; }
int twai_reconfigure_alerts(uint32_t, uint32_t*) { return ESP_OK; }
int twai_get_status_info(twai_status_info_t* status) { *status = {}; return ESP_OK; }
int twai_read_alerts(uint32_t* alerts, unsigned) {
    *alerts = rxAlert ? TWAI_ALERT_RX_DATA : 0;
    rxAlert = false;
    return *alerts ? ESP_OK : -1;
}

int twai_transmit(const twai_message_t* request, unsigned) {
    const int command = request->data[0] | (request->data[1] << 8);
    if (!powered || request->identifier != address || command == failedCommand) return ESP_OK;
    twai_message_t response{};
    response.identifier = 1;
    response.data_length_code = 8;
    response.data[0] = request->data[0];
    response.data[1] = request->data[1];
    response.data[2] = address;
    response.data[4] = 37;
    if (command == 0x100) address = request->data[4];
    incoming.push_back(response);
    rxAlert = true;
    return ESP_OK;
}

int twai_receive(twai_message_t* frame, unsigned) {
    if (incoming.empty()) return -1;
    *frame = incoming.front();
    incoming.pop_front();
    return ESP_OK;
}

int main() {
    PHOTOELECTRICITY sensor;
    esp32c3_can.begin();
    for (int command : {0x000, 0x100, 0x101}) {
        failedCommand = command;
        assert(sensor.begin(0) != 0 && !powered);
    }
    failedCommand = -1;
    assert(sensor.begin(0) == 0 && address == 0x31);
    int16_t value = 0;
    assert(sensor.get_position(1, value) == 0 && value == 37);

    // No module owns logical address two. A latched alert must not publish the last value.
    rxAlert = true;
    value = 1234;
    assert(sensor.get_position(2, value) != 0 && value == 1234);
    assert(sensor.get_position(1, value) == 0 && value == 37);

    twai_message_t request{};
    request.identifier = address;
    request.data_length_code = 4;
    request.data[1] = 2;
    assert(twai_transmit(&request, 0) == ESP_OK);
    request.data[0] = 2;
    assert(twai_transmit(&request, 0) == ESP_OK);
    // Two frames can share one alert. Both must remain readable in order.
    assert(incoming.size() == 2);
    assert(esp32c3_can.read() == 0 && esp32c3_can.receive_data_struct->cmd == 0x200);
    assert(esp32c3_can.read() == 0 && esp32c3_can.receive_data_struct->cmd == 0x202);
    assert(incoming.empty());
}
