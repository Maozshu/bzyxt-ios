13: [ function(e, r) {
r.exports = function(e) {
var r = t.codegen([ "r", "l" ], e.name + "$decode")("if(!(r instanceof Reader))")("r=Reader.create(r)")("var c=l===undefined?r.len:r.pos+l,m=new this.ctor" + (e.fieldsArray.filter(function(e) {
return e.map;
}).length ? ",k,value" : ""))("while(r.pos<c){")("var t=r.uint32()");
e.group && r("if((t&7)===4)")("break");
r("switch(t>>>3){");
for (var s = 0; s < e.fieldsArray.length; ++s) {
var c = e._fieldsArray[s].resolve(), i = c.resolvedType instanceof a ? "int32" : c.type, l = "m" + t.safeProp(c.name);
r("case %i:", c.id);
if (c.map) {
r("if(%s===util.emptyObject)", l)("%s={}", l)("var c2 = r.uint32()+r.pos");
o.defaults[c.keyType] !== undefined ? r("k=%j", o.defaults[c.keyType]) : r("k=null");
o.defaults[i] !== undefined ? r("value=%j", o.defaults[i]) : r("value=null");
r("while(r.pos<c2){")("var tag2=r.uint32()")("switch(tag2>>>3){")("case 1: k=r.%s(); break", c.keyType)("case 2:");
o.basic[i] === undefined ? r("value=types[%i].decode(r,r.uint32())", s) : r("value=r.%s()", i);
r("break")("default:")("r.skipType(tag2&7)")("break")("}")("}");
o.long[c.keyType] !== undefined ? r('%s[typeof k==="object"?util.longToHash(k):k]=value', l) : r("%s[k]=value", l);
} else if (c.repeated) {
r("if(!(%s&&%s.length))", l, l)("%s=[]", l);
o.packed[i] !== undefined && r("if((t&7)===2){")("var c2=r.uint32()+r.pos")("while(r.pos<c2)")("%s.push(r.%s())", l, i)("}else");
o.basic[i] === undefined ? r(c.resolvedType.group ? "%s.push(types[%i].decode(r))" : "%s.push(types[%i].decode(r,r.uint32()))", l, s) : r("%s.push(r.%s())", l, i);
} else o.basic[i] === undefined ? r(c.resolvedType.group ? "%s=types[%i].decode(r)" : "%s=types[%i].decode(r,r.uint32())", l, s) : r("%s=r.%s()", l, i);
r("break");
}
r("default:")("r.skipType(t&7)")("break")("}")("}");
for (s = 0; s < e._fieldsArray.length; ++s) {
var u = e._fieldsArray[s];
u.required && r("if(!m.hasOwnProperty(%j))", u.name)("throw util.ProtocolError(%j,{instance:m})", n(u));
}
return r("return m");
};
var a = e(15), o = e(36), t = e(37);
function n(e) {
return "missing required '" + e.name + "'";
}
}, {
15: 15,
36: 36,
37: 37
} ],