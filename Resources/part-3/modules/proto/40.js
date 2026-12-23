40: [ function(e, r) {
r.exports = function(e) {
var r = o.codegen([ "m" ], e.name + "$verify")('if(typeof m!=="object"||m===null)')("return%j", "object expected"), a = {};
e.oneofsArray.length && r("var p={}");
for (var c = 0; c < e.fieldsArray.length; ++c) {
var i = e._fieldsArray[c].resolve(), l = "m" + o.safeProp(i.name);
i.optional && r("if(%s!=null&&m.hasOwnProperty(%j)){", l, i.name);
if (i.map) {
r("if(!util.isObject(%s))", l)("return%j", t(i, "object"))("var k=Object.keys(%s)", l)("for(var i=0;i<k.length;++i){");
s(r, i, "k[i]");
n(r, i, c, l + "[k[i]]")("}");
} else if (i.repeated) {
r("if(!Array.isArray(%s))", l)("return%j", t(i, "array"))("for(var i=0;i<%s.length;++i){", l);
n(r, i, c, l + "[i]")("}");
} else {
if (i.partOf) {
var u = o.safeProp(i.partOf.name);
1 === a[i.partOf.name] && r("if(p%s===1)", u)("return%j", i.partOf.name + ": multiple values");
a[i.partOf.name] = 1;
r("p%s=1", u);
}
n(r, i, c, l);
}
i.optional && r("}");
}
return r("return null");
};
var a = e(15), o = e(37);
function t(e, r) {
return e.name + ": " + r + (e.repeated && "array" !== r ? "[]" : e.map && "object" !== r ? "{k:" + e.keyType + "}" : "") + " expected";
}
function n(e, r, o, n) {
if (r.resolvedType) if (r.resolvedType instanceof a) {
e("switch(%s){", n)("default:")("return%j", t(r, "enum value"));
for (var s = Object.keys(r.resolvedType.values), c = 0; c < s.length; ++c) e("case %i:", r.resolvedType.values[s[c]]);
e("break")("}");
} else e("{")("var e=types[%i].verify(%s);", o, n)("if(e)")("return%j+e", r.name + ".")("}"); else switch (r.type) {
case "int32":
case "uint32":
case "sint32":
case "fixed32":
case "sfixed32":
e("if(!util.isInteger(%s))", n)("return%j", t(r, "integer"));
break;

case "int64":
case "uint64":
case "sint64":
case "fixed64":
case "sfixed64":
e("if(!util.isInteger(%s)&&!(%s&&util.isInteger(%s.low)&&util.isInteger(%s.high)))", n, n, n, n)("return%j", t(r, "integer|Long"));
break;

case "float":
case "double":
e('if(typeof %s!=="number")', n)("return%j", t(r, "number"));
break;

case "bool":
e('if(typeof %s!=="boolean")', n)("return%j", t(r, "boolean"));
break;

case "string":
e("if(!util.isString(%s))", n)("return%j", t(r, "string"));
break;

case "bytes":
e('if(!(%s&&typeof %s.length==="number"||util.isString(%s)))', n, n, n)("return%j", t(r, "buffer"));
}
return e;
}
function s(e, r, a) {
switch (r.keyType) {
case "int32":
case "uint32":
case "sint32":
case "fixed32":
case "sfixed32":
e("if(!util.key32Re.test(%s))", a)("return%j", t(r, "integer key"));
break;

case "int64":
case "uint64":
case "sint64":
case "fixed64":
case "sfixed64":
e("if(!util.key64Re.test(%s))", a)("return%j", t(r, "integer|Long key"));
break;

case "bool":
e("if(!util.key2Re.test(%s))", a)("return%j", t(r, "boolean key"));
}
return e;
}
}, {
15: 15,
37: 37
} ],