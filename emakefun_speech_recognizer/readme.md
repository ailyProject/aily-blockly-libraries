# LD3320D speech recognition

Emakefun LD3320D speech recognition module library supports multiple modes such as automatic recognition, key triggering, keyword triggering, etc.

## Library Info

| Field | Value |
|-------|-------|
| Package | @aily-project/lib-emakefun-speech-recognizer |
| Version | 1.0.0 |
| Author | Emakefun |
| Source | https://github.com/emakefun-arduino-library/emakefun_speech_recognizer |
| License | MIT |

## Supported Boards

Arduino AVR, ESP32

## Description

Emakefun LD3320D speech recognition module library supports multiple modes such as automatic recognition, key triggering, keyword triggering, etc.

## Quick Start

1. Enable `@aily-project/lib-emakefun-speech-recognizer` in Aily Blockly.
2. Add the library blocks, initialize hardware in `arduino_setup()`, then use read/write blocks in `arduino_loop()`.

### 1.0.1 词条注册结果

原有积木和 C++ 的 `AddKeyword(id, word)` 调用仍然可用。Coder 可通过 `AddKeywordChecked(id, word)` 读取 Wire 错误码，返回 0 表示提交成功。UNO 默认 Wire 单笔最多容纳 31 字节词条；32–50 字节会返回 1。ESP32-S3 已验证单笔 50 字节。写入遭拒时，驱动终止本次注册，下一次调用可重试。词条按字节计数，沿用原库最多取前 50 字节的行为。
