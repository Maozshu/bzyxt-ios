12: [ function(e, r, a) {
var o = a, t = e(15), n = e(37);
function s(e, r, a, o) {
if (r.resolvedType) if (r.resolvedType instanceof t) {
e("switch(d%s){", o);
for (var n = r.resolvedType.values, s = Object.keys(n), c = 0; c < s.length; ++c) {
r.repeated && n[s[c]] === r.typeDefault && e("default:");
e("case%j:", s[c])("case %i:", n[s[c]])("m%s=%j", o, n[s[c]])("break");
}
e("}");
} else e('if(typeof d%s!=="object")', o)("throw TypeError(%j)", r.fullName + ": object expected")("m%s=types[%i].fromObject(d%s)", o, a, o); else {
var i = !1;
switch (r.type) {
case "double":
case "float":
e("m%s=Number(d%s)", o, o);
break;

case "uint32":
case "fixed32":
e("m%s=d%s>>>0", o, o);
break;

case "int32":
case "sint32":
case "sfixed32":
e("m%s=d%s|0", o, o);
break;

case "uint64":
i = !0;

case "int64":
case "sint64":
case "fixed64":
case "sfixed64":
e("if(util.Long)")("(m%s=util.Long.fromValue(d%s)).unsigned=%j", o, o, i)('else if(typeof d%s==="string")', o)("m%s=parseInt(d%s,10)", o, o)('else if(typeof d%s==="number")', o)("m%s=d%s", o, o)('else if(typeof d%s==="object")', o)("m%s=new util.LongBits(d%s.low>>>0,d%s.high>>>0).toNumber(%s)", o, o, o, i ? "true" : "");
break;

case "bytes":
e('if(typeof d%s==="string")', o)("util.base64.decode(d%s,m%s=util.newBuffer(util.base64.length(d%s)),0)", o, o, o)("else if(d%s.length)", o)("m%s=d%s", o, o);
break;

case "string":
e("m%s=String(d%s)", o, o);
break;

case "bool":
e("m%s=Boolean(d%s)", o, o);
}
}
return e;
}
o.fromObject = function(e) {
var r = e.fieldsArray, a = n.codegen([ "d" ], e.name + "$fromObject")("if(d instanceof this.ctor)")("return d");
if (!r.length) return a("return new this.ctor");
a("var m=new this.ctor");
for (var o = 0; o < r.length; ++o) {
var c = r[o].resolve(), i = n.safeProp(c.name);
if (c.map) {
a("if(d%s){", i)('if(typeof d%s!=="object")', i)("throw TypeError(%j)", c.fullName + ": object expected")("m%s={}", i)("for(var ks=Object.keys(d%s),i=0;i<ks.length;++i){", i);
s(a, c, o, i + "[ks[i]]")("}")("}");
} else if (c.repeated) {
a("if(d%s){", i)("if(!Array.isArray(d%s))", i)("throw TypeError(%j)", c.fullName + ": array expected")("m%s=[]", i)("for(var i=0;i<d%s.length;++i){", i);
s(a, c, o, i + "[i]")("}")("}");
} else {
c.resolvedType instanceof t || a("if(d%s!=null){", i);
s(a, c, o, i);
c.resolvedType instanceof t || a("}");
}
}
return a("return m");
};
function c(e, r, a, o) {
if (r.resolvedType) r.resolvedType instanceof t ? e("d%s=o.enums===String?types[%i].values[m%s]:m%s", o, a, o, o) : e("d%s=types[%i].toObject(m%s,o)", o, a, o); else {
var n = !1;
switch (r.type) {
case "double":
case "float":
e("d%s=o.json&&!isFinite(m%s)?String(m%s):m%s", o, o, o, o);
break;

case "uint64":
n = !0;

case "int64":
case "sint64":
case "fixed64":
case "sfixed64":
e('if(typeof m%s==="number")', o)("d%s=o.longs===String?String(m%s):m%s", o, o, o)("else")("d%s=o.longs===String?util.Long.prototype.toString.call(m%s):o.longs===Number?new util.LongBits(m%s.low>>>0,m%s.high>>>0).toNumber(%s):m%s", o, o, o, o, n ? "true" : "", o);
break;

case "bytes":
e("d%s=o.bytes===String?util.base64.encode(m%s,0,m%s.length):o.bytes===Array?Array.prototype.slice.call(m%s):m%s", o, o, o, o, o);
break;

default:
e("d%s=m%s", o, o);
}
}
return e;
}
o.toObject = function(e) {
var r = e.fieldsArray.slice().sort(n.compareFieldsById);
if (!r.length) return n.codegen()("return {}");
for (var a = n.codegen([ "m", "o" ], e.name + "$toObject")("if(!o)")("o={}")("var d={}"), o = [], s = [], i = [], l = 0; l < r.length; ++l) r[l].partOf || (r[l].resolve().repeated ? o : r[l].map ? s : i).push(r[l]);
if (o.length) {
a("if(o.arrays||o.defaults){");
for (l = 0; l < o.length; ++l) a("d%s=[]", n.safeProp(o[l].name));
a("}");
}
if (s.length) {
a("if(o.objects||o.defaults){");
for (l = 0; l < s.length; ++l) a("d%s={}", n.safeProp(s[l].name));
a("}");
}
if (i.length) {
a("if(o.defaults){");
for (l = 0; l < i.length; ++l) {
var u = i[l], p = n.safeProp(u.name);
if (u.resolvedType instanceof t) a("d%s=o.enums===String?%j:%j", p, u.resolvedType.valuesById[u.typeDefault], u.typeDefault); else if (u.long) a("if(util.Long){")("var n=new util.Long(%i,%i,%j)", u.typeDefault.low, u.typeDefault.high, u.typeDefault.unsigned)("d%s=o.longs===String?n.toString():o.longs===Number?n.toNumber():n", p)("}else")("d%s=o.longs===String?%j:%i", p, u.typeDefault.toString(), u.typeDefault.toNumber()); else if (u.bytes) {
var d = "[" + Array.prototype.slice.call(u.typeDefault).join(",") + "]";
a("if(o.bytes===String)d%s=%j", p, String.fromCharCode.apply(String, u.typeDefault))("else{")("d%s=%s", p, d)("if(o.bytes!==Array)d%s=util.newBuffer(d%s)", p, p)("}");
} else a("d%s=%j", p, u.typeDefault);
}
a("}");
}
var m = !1;
for (l = 0; l < r.length; ++l) {
u = r[l];
var g = e._fieldsArray.indexOf(u);
p = n.safeProp(u.name);
if (u.map) {
if (!m) {
m = !0;
a("var ks2");
}
a("if(m%s&&(ks2=Object.keys(m%s)).length){", p, p)("d%s={}", p)("for(var j=0;j<ks2.length;++j){");
c(a, u, g, p + "[ks2[j]]")("}");
} else if (u.repeated) {
a("if(m%s&&m%s.length){", p, p)("d%s=[]", p)("for(var j=0;j<m%s.length;++j){", p);
c(a, u, g, p + "[j]")("}");
} else {
a("if(m%s!=null&&m.hasOwnProperty(%j)){", p, u.name);
c(a, u, g, p);
u.partOf && a("if(o.oneofs)")("d%s=%j", n.safeProp(u.partOf.name), u.name);
}
a("}");
}
return a("return d");
};
}, {
15: 15,
37: 37
} ],