---
'pearkit': minor
---

Voice input: talk instead of typing. `VoiceButton` (and `useVoiceInput` with `VoiceButtonView` for your own look): press the microphone to record (a red dot, the clock and the level), press again and the words are written into the field. Nothing is sent and no audio is attached. Esc cancels. The app supplies `transcribe(audio, mime)`, so Pearkit holds no key. Failures are said in words (a refused, missing or busy microphone); if only the writing failed, the recording is kept and a press tries again. `onStart` / `onStop` let an app act while listening. Built on `createWebRecorder` (a native app passes its own recorder) and `LevelMeter`. `Composer` takes it with `voice={{ transcribe }}`, right of the field and left of Send; the words join what is already written (`appendSpoken`, tested).
