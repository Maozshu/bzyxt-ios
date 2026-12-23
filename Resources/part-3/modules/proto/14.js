14: [ function(e, r) {
r.exports = function(e) {
for (var r, s = t.codegen([ "m", "w" ], e.name + "$encode")("if(!w)")("w=Writer.create()"), c = e.fieldsArray.slice().sort(t.compareFieldsById), i = 0; i < c.length; ++i) {
var l = c[i].resolve(), u = e._fieldsArray.indexOf(l), p = l.resolvedType instanceof a ? "int32" : l.type, d = o.basic[p];
r = "m" + t.safeProp(l.name);
if (l.map) {
s("if(%s!=null&&Object.hasOwnProperty.call(m,%j)){", r, l.name)("for(var ks=Object.keys(%s),i=0;i<ks.length;++i){", r)("w.uint32(%i).fork().uint32(%i).%s(ks[i])", (l.id << 3 | 2) >>> 0, 8 | o.mapKey[l.keyType], l.keyType);
d === undefined ? s("types[%i].encode(%s[ks[i]],w.uint32(18).fork()).ldelim().ldelim()", u, r) : s(".uint32(%i).%s(%s[ks[i]]).ldelim()", 16 | d, p, r);
s("}")("}");
} else if (l.repeated) {
s("if(%s!=null&&%s.length){", r, r);
if (l.packed && o.packed[p] !== undefined) s("w.uint32(%i).fork()", (l.id << 3 | 2) >>> 0)("for(var i=0;i<%s.length;++i)", r)("w.%s(%s[i])", p, r)("w.ldelim()"); else {
s("for(var i=0;i<%s.length;++i)", r);
d === undefined ? n(s, l, u, r + "[i]") : s("w.uint32(%i).%s(%s[i])", (l.id << 3 | d) >>> 0, p, r);
}
s("}");
} else {
l.optional && s("if(%s!=null&&Object.hasOwnProperty.call(m,%j))", r, l.name);
d === undefined ? n(s, l, u, r) : s("w.uint32(%i).%s(%s)", (l.id << 3 | d) >>> 0, p, r);
}
}
return s("return w");
};
var a = e(15), o = e(36), t = e(37);
function n(e, r, a, o) {
return r.resolvedType.group ? e("types[%i].encode(%s,w.uint32(%i)).uint32(%i)", a, o, (r.id << 3 | 3) >>> 0, (r.id << 3 | 4) >>> 0) : e("types[%i].encode(%s,w.uint32(%i).fork()).ldelim()", a, o, (r.id << 3 | 2) >>> 0);
}
}, {
15: 15,
36: 36,
37: 37
} ],