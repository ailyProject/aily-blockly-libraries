// Extract src.7z, then run from grbl-stm32 with a desktop C++11 compiler.
// c++ -std=c++11 -Itests -Isrc/GrblSTM32 tests/planner.cpp -o planner
#include "Arduino.h"
#include <cassert>
#define private public
#include "GrblSTM32.cpp"
#undef private

struct Rig {
  Stream serial;
  GrblSTM32 machine{0,3,1,4,2,5,6,26,27,28,8};
  Rig() { machine.attachSerial(serial); }
  std::string send(const std::string &s) {
    serial.input+=s;
    serial.output.clear();
    machine.tick();
    return serial.output;
  }
};

int main() {
  for (char axis : std::string("XYZ")) {
    Rig a,b;
    std::string cmd=std::string("G1 F2000 ")+axis;
    assert(a.send(cmd+"10\n")=="ok\n");
    assert(b.send(cmd+"-10\n")=="ok\n");
    const auto &p=a.machine.q[0], &q=b.machine.q[0];
    assert(p.nominal==q.nominal && p.accel==q.accel);
    assert(fabs(p.nominal-500.0f*250/60)<0.01f && fabs(p.accel-2500)<0.01f);
  }
  Rig r;
  assert(r.send("G91 G1 X1 F60\r\n")=="ok\n");
  assert(r.send("G91 G1 X1 F60\n")=="ok\n");
  assert(r.machine.pl_pos[0]==500);
  assert(r.send("G1 G21 G90 X10 F60 ;comment\n")=="ok\n");
  assert(r.machine.pl_pos[0]==2500);
  assert(r.send("g91 g1 x1 (note)\nG1 X")=="ok\n");
  assert(r.send("2\n")=="ok\n");
  assert(r.machine.pl_pos[0]==3250);
  assert(r.send("G90 G91 X5\n")=="error:20\n");
  assert(r.send("G1 X5"+std::string(100,'0')+"\n")=="error:11\n");
  assert(r.machine.pl_pos[0]==3250);
  Rig inch;
  assert(inch.send("G1 G91 G20 X1 F5\n")=="ok\n");
  assert(inch.machine.pl_pos[0]==6350);
  Rig diagonal;
  diagonal.send("G1 X-3 Y4 F9999\n");
  assert(fabs(diagonal.machine.q[0].nominal-500.0f*250/60)<0.01f);
  assert(fabs(diagonal.machine.q[0].accel-2500)<0.01f);

  Rig arc;
  assert(arc.send("G3 X1 Y1 I0 J1 F60\n")=="ok\n");
  assert(arc.send("G3 X0 Y2 I-1\n")=="ok\n");
  assert(arc.machine.pl_pos[0]==0 && arc.machine.pl_pos[1]==500);
  assert(arc.send("G2 X0 Y2 R1\n")=="error:34\n");
  Rig stop;
  assert(stop.send("M3 S250 G1 X10 F60\n")=="ok\n");
  assert(pwm);
  stop.send("!");
  assert(stop.machine.hold && !pwm);
  stop.send(std::string(1,0x18)+"G1 X4\n");
  assert(!pwm && stop.machine.isIdle() && !stop.machine.queueCount());
  assert(stop.machine.pl_pos[0]==stop.machine.pos[0]);
  stop.send("G1 X1 F60\n!");
  assert(stop.machine.hold && !pwm);
  Rig home;
  assert(home.send("$22=1\n$H\n").find("Homing")!=std::string::npos);
  assert(home.send("G1 X10 F60\n")=="error:9\n");
  hit=true;
  for(int n=0;n<260;++n){clockUs+=100000;home.machine.tick();}
  assert(home.machine.state==GRBL_ALARM && !pwm);
  hit=false;
  Rig limits;
  limits.send("G91 G1 X10 F60\n");
  hit=true;
  limits.machine.tick();
  assert(limits.machine.state==GRBL_ALARM && limits.machine.queueCount()==0);
  hit=false;
  Rig run;
  run.send("G91 G1 X1 F60\nG91 G1 X1 F60\n");
  for(int n=0;n<510;++n){clockUs+=100000;run.machine.tick();}
  assert(run.machine.isIdle() && run.machine.pos[0]==500);
}
