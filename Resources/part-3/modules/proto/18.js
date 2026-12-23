18: [ function(e, r, a) {
var o = a;
o.build = "minimal";
o.Writer = e(42);
o.BufferWriter = e(43);
o.Reader = e(27);
o.BufferReader = e(28);
o.util = e(39);
o.rpc = e(31);
o.roots = e(30);
o.configure = t;
function t() {
o.util._configure();
o.Writer._configure(o.BufferWriter);
o.Reader._configure(o.BufferReader);
}
t();
}, {
27: 27,
28: 28,
30: 30,
31: 31,
39: 39,
42: 42,
43: 43
} ],