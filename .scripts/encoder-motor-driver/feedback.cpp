#include <Arduino.h>
#include <cassert>
#include <chrono>
#include <thread>
#include "encoder_motor.h"

namespace {
using namespace std::chrono_literals;
void (*falling)(void*) = nullptr;
void* encoder = nullptr;
int phaseB = 0;
}

void pinMode(int, int) {}
void attachInterruptArg(int pin, void (*callback)(void*), void* context, int mode) {
  assert(pin == 6 && mode == FALLING);
  falling = callback;
  encoder = context;
}
int gpio_get_level(int pin) {
  assert(pin == 7);
  return phaseB;
}

int main() {
  static_assert(em::Motor::kPwmFrequency == 250);
  static_assert(em::Motor::kPwmResolution == 10);
  em::EncoderMotor motor(4, 5, 6, 7, 12, 90, em::EncoderMotor::kBPhaseLeads);
  motor.Init();
  // Let the real 50 ms speed sampler establish a stationary baseline.
  std::this_thread::sleep_for(120ms);
  for (int direction : {1, -1}) {
    phaseB = direction > 0 ? 0 : 1;
    for (int n = 0; n < 1080; ++n) falling(encoder);
    assert(motor.EncoderPulseCount() == direction * 1080);
    assert(motor.GetRevolutions() == direction);
    const auto limit = std::chrono::steady_clock::now() + 1s;
    bool sawMotion = false;
    while (std::chrono::steady_clock::now() < limit) {
      const auto rpm = motor.SpeedRpm();
      if (direction * rpm > 0) sawMotion = true;
      if (sawMotion && rpm == 0) break;
      std::this_thread::sleep_for(1ms);
    }
    assert(sawMotion && motor.SpeedRpm() == 0);
    motor.ResetPulseCount();
    assert(motor.EncoderPulseCount() == 0 && motor.GetRevolutions() == 0);
    const auto until = std::chrono::steady_clock::now() + 160ms;
    do {
      assert(motor.SpeedRpm() == 0);
      std::this_thread::sleep_for(1ms);
    } while (std::chrono::steady_clock::now() < until);
  }
}
