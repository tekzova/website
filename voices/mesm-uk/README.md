# British English voices for ZovaPDF

These files are downloaded by the ZovaPDF app (Tekzova Technologies) when a user picks one of its
British natural voices: Bryony, Maeve (women) and Edwin, Hugh (men).

They are the mesm-tts voices by mesmer.tools, licensed under the Apache License 2.0 (see `LICENSE`
and `NOTICE-mesm-tts`). Source: https://huggingface.co/mesmertech/mesm-tts, revision
1b14d5c9f905ab40a43bac50c0c80babca407b02, files `onnx/voices/<name>.onnx`.

Changes made by Tekzova Technologies (18 Dec 2026), so that the sherpa-onnx engine in the app can run them:

- one extra model input named `style` ([1, 1] float) was added as the second input; the model does not use it;
- the model's metadata was replaced with the keys sherpa-onnx reads (`model_type` kokoro, `sample_rate` 24000,
  `n_speakers` 1, `style_dim` 510,1,1, `voice`, `has_espeak` 0, `language`, `model_name`).

The weights themselves are unchanged. The voices are synthetic; do not use them to impersonate a real
person or to mislead listeners about who is speaking.
