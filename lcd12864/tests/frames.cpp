// Extract src.7z and compile in lcd12864 with a desktop compiler.
// c++ -std=c++11 -Itests -Isrc/LCD12864 tests/frames.cpp src/LCD12864/LCD12864.cpp -o frames
#include "LCD12864.h"
#include <cassert>
#include <vector>

static bool cs, clk, sid;
static unsigned count, bits;
static std::vector<unsigned> frames;

void digitalWrite(int pin, int value) {
  if (pin==1) {
    if (cs && !value) {
      assert(count==24);
      assert((bits>>16)==0xf8 || (bits>>16)==0xfa);
      assert(!(bits & 0x0f0f));
      frames.push_back(((bits>>16)==0xfa ? 256 : 0) | ((bits>>8)&240) | ((bits>>4)&15));
      bits=count=0;
    }
    cs=value;
  } else if (pin==2) sid=value;
  else if (pin==3) {
    if (!clk && value) {
      assert(cs);
      bits=(bits<<1)|sid;
      ++count;
    }
    clk=value;
  }
}

static void checkGraphics() {
  unsigned n=0;
  assert(frames.at(n++)==0x34);
  for (unsigned y=0; y<32; ++y) {
    assert(frames.at(n++)==(128+y));
    assert(frames.at(n++)==128);
    for (unsigned x=0; x<32; ++x) assert(frames.at(n++)==256);
  }
  assert(frames.at(n++)==0x36);
  assert(frames.at(n++)==0x30);
}

int main() {
  LCD12864.begin(1,2,3);
  assert(!cs && !count);
  frames.clear();
  LCD12864.print(u8"你");
  assert(frames==std::vector<unsigned>({0x80,0x1c4,0x1e3}));
  for (unsigned slot=0; slot<4; ++slot) {
    frames.clear();
    LCD12864.writeCGRAM(slot,"AA,55");
    assert(frames.at(0)==(64+slot*16) && frames.at(1)==0x1aa && frames.at(2)==0x155);
    LCD12864.writeCGRAMChar(slot);
    assert(frames.at(frames.size()-2)==256 && frames.back()==256+slot*2);
  }
  frames.clear();
  LCD12864.setInvert(true);
  LCD12864.setInvert(true);
  assert(frames.size()==7);
  for (int i=0;i<4;++i) assert(frames[i+1]==unsigned(4+i));
  LCD12864.setInvert(false);
  assert(frames.size()==14);
  frames.clear();
  LCD12864.enterGraphicMode();
  checkGraphics();
  frames.clear();
  LCD12864.clear();
  checkGraphics();
  assert(frames.back()==1);
  LCD12864.exitGraphicMode();
  assert(!cs && !count);
}
