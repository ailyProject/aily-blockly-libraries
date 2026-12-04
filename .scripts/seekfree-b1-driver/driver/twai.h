#pragma once
#include <cstdint>
struct twai_message_t { uint32_t flags{},identifier{}; uint8_t data_length_code{}; alignas(4) uint8_t data[8]{}; };
struct twai_status_info_t { unsigned long bus_error_count{},msgs_to_tx{},tx_error_counter{},tx_failed_count{}; };
struct twai_general_config_t { int tx,rx,mode; };
struct twai_timing_config_t { int bps; };
struct twai_filter_config_t { uint32_t acceptance_code,acceptance_mask; bool single_filter; };
#define TWAI_GENERAL_CONFIG_DEFAULT(tx,rx,mode) {tx,rx,mode}
#define TWAI_TIMING_CONFIG_1MBITS() {1000000}
#define TWAI_FILTER_CONFIG_ACCEPT_ALL() {0,0xffffffffu,true}
#define pdMS_TO_TICKS(n) (n)
enum { ESP_OK=0, TWAI_MODE_NORMAL=0, TWAI_ALERT_RX_DATA=1, TWAI_ALERT_RX_QUEUE_FULL=2, TWAI_ALERT_ERR_PASS=4, TWAI_ALERT_BUS_ERROR=8, TWAI_ALERT_TX_FAILED=16, TWAI_ALERT_TX_SUCCESS=32 };
int twai_driver_install(const twai_general_config_t*,const twai_timing_config_t*,const twai_filter_config_t*);
int twai_start();
int twai_reconfigure_alerts(uint32_t,uint32_t*);
int twai_transmit(const twai_message_t*,unsigned);
int twai_receive(twai_message_t*,unsigned);
int twai_read_alerts(uint32_t*,unsigned);
int twai_get_status_info(twai_status_info_t*);
