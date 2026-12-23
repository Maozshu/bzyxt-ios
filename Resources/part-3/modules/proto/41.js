41: [ function(e, r, a) {
var o = a, t = e(21);
o[".google.protobuf.Any"] = {
fromObject: function(e) {
if (e && e["@type"]) {
var r = e["@type"].substring(e["@type"].lastIndexOf("/") + 1), a = this.lookup(r);
if (a) {
var o = "." === e["@type"].charAt(0) ? e["@type"].substr(1) : e["@type"];
-1 === o.indexOf("/") && (o = "/" + o);
return this.create({
type_url: o,
value: a.encode(a.fromObject(e)).finish()
});
}
}
return this.fromObject(e);
},
toObject: function(e, r) {
var a = "", o = "";
if (r && r.json && e.type_url && e.value) {
o = e.type_url.substring(e.type_url.lastIndexOf("/") + 1);
a = e.type_url.substring(0, e.type_url.lastIndexOf("/") + 1);
var n = this.lookup(o);
n && (e = n.decode(e.value));
}
if (!(e instanceof this.ctor) && e instanceof t) {
var s = e.$type.toObject(e, r);
"" === a && (a = "type.googleapis.com/");
o = a + ("." === e.$type.fullName[0] ? e.$type.fullName.substr(1) : e.$type.fullName);
s["@type"] = o;
return s;
}
return this.toObject(e, r);
}
};
}, {
21: 21
} ],