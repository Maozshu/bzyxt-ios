61: [ function(e, t, i) {
(i = t.exports = e("./lib/_stream_readable.js")).Stream = i;
i.Readable = i;
i.Writable = e("./lib/_stream_writable.js");
i.Duplex = e("./lib/_stream_duplex.js");
i.Transform = e("./lib/_stream_transform.js");
i.PassThrough = e("./lib/_stream_passthrough.js");
i.finished = e("./lib/internal/streams/end-of-stream.js");
i.pipeline = e("./lib/internal/streams/pipeline.js");
}, {
"./lib/_stream_duplex.js": 48,
"./lib/_stream_passthrough.js": 49,
"./lib/_stream_readable.js": 50,
"./lib/_stream_transform.js": 51,
"./lib/_stream_writable.js": 52,
"./lib/internal/streams/end-of-stream.js": 56,
"./lib/internal/streams/pipeline.js": 58
} ],