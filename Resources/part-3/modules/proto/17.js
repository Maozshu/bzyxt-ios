17: [ function(e, r) {
var a = r.exports = e(18);
a.build = "light";
a.load = function(e, r, o) {
if ("function" == typeof r) {
o = r;
r = new a.Root();
} else r || (r = new a.Root());
return r.load(e, o);
};
a.loadSync = function(e, r) {
r || (r = new a.Root());
return r.loadSync(e);
};
a.encoder = e(14);
a.decoder = e(13);
a.verifier = e(40);
a.converter = e(12);
a.ReflectionObject = e(24);
a.Namespace = e(23);
a.Root = e(29);
a.Enum = e(15);
a.Type = e(35);
a.Field = e(16);
a.OneOf = e(25);
a.MapField = e(20);
a.Service = e(33);
a.Method = e(22);
a.Message = e(21);
a.wrappers = e(41);
a.types = e(36);
a.util = e(37);
a.ReflectionObject._configure(a.Root);
a.Namespace._configure(a.Type, a.Service, a.Enum);
a.Root._configure(a.Type);
a.Field._configure(a.Type);
}, {
12: 12,
13: 13,
14: 14,
15: 15,
16: 16,
18: 18,
20: 20,
21: 21,
22: 22,
23: 23,
24: 24,
25: 25,
29: 29,
33: 33,
35: 35,
36: 36,
37: 37,
40: 40,
41: 41
} ],