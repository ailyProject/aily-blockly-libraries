#include <cassert>
#include "Encoder.h"
volatile uint32_t inputBanks[2] = {~0u, ~0u};
void (*handlers[49])() = {};
void attachInterrupt(uint8_t pin, void (*handler)(), int mode) {
    assert(pin < 49 && mode == CHANGE);
    handlers[pin] = handler;
}
static void edge(unsigned pin, bool high) {
    const auto bit = digitalPinToBitMask(pin);
    auto& bank = inputBanks[digitalPinToPort(pin)];
    assert(((bank & bit) != 0) != high);
    bank = high ? bank | bit : bank & ~bit;
    if (handlers[pin]) handlers[pin]();
}
int main() {
    ENCODER encoder(41, 40);
    encoder.begin();
    encoder.write(37);
    const long initial = encoder.readAndReset();
    edge(41, false); edge(40, false); edge(41, true); edge(40, true);
    const long first = encoder.readAndReset();
    edge(40, false); edge(41, false); edge(40, true); edge(41, true);
    const long reverse = encoder.readAndReset();
    const long cleared = encoder.read();
    assert(handlers[41] && handlers[40]);
    assert(initial == 37 && first == -4 && reverse == 4 && cleared == 0);
}
