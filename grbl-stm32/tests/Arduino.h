#pragma once
#define PI 3.14159265358979323846
#include <stdint.h>
#include <stdlib.h>
#include <math.h>
#include <cstring>
#include <string>

enum { LOW, HIGH, OUTPUT, INPUT_PULLUP };
static uint32_t clockUs;
static bool hit, pwm;
static int levels[32];
inline void digitalWrite(int pin, int value) { levels[pin]=value; }
inline void analogWrite(int pin, int value) { if (pin==8) pwm=(value!=0); }
inline int digitalRead(int) { return hit ? LOW : HIGH; }
inline void pinMode(int pin, int) { if (pin==8) pwm=false; }
inline void delayMicroseconds(int) {}
inline uint32_t micros() { return clockUs; }
inline long constrain(long v, long a, long b) { return v<a?a:v>b?b:v; }

struct String : std::string {
  String(int n) : std::string(std::to_string(n)) {}
  String(const char* s) : std::string(s) {}
};
struct Stream {
  std::string input, output;
  int available() { return input.size(); }
  int read() { char c=input.front(); input.erase(0,1); return c; }
  void print(const char *s) { output+=s; }
  void print(char c) { output+=c; }
  void print(int n) { output+=std::to_string(n); }
  void println(float v, int n) { print(v,n); output+='\n'; }
  void print(float n, int) { output+=std::to_string(n); }
  void println(const char *s) { print(s); output+='\n'; }
};
