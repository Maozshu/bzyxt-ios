5: [ function(e, t) {
"use strict";
const i = e("../base/reporter").Reporter, r = e("../base/buffer").EncoderBuffer, n = e("../base/buffer").DecoderBuffer, a = e("minimalistic-assert"), s = [ "seq", "seqof", "set", "setof", "objid", "bool", "gentime", "utctime", "null_", "enum", "int", "objDesc", "bitstr", "bmpstr", "charstr", "genstr", "graphstr", "ia5str", "iso646str", "numstr", "octstr", "printstr", "t61str", "unistr", "utf8str", "videostr" ], o = [ "key", "obj", "use", "optional", "explicit", "implicit", "def", "choice", "any", "contains" ].concat(s);
function c(e, t, i) {
const r = {};
this._baseState = r;
r.name = i;
r.enc = e;
r.parent = t || null;
r.children = null;
r.tag = null;
r.args = null;
r.reverseArgs = null;
r.choice = null;
r.optional = !1;
r.any = !1;
r.obj = !1;
r.use = null;
r.useDecoder = null;
r.key = null;
r.default = null;
r.explicit = null;
r.implicit = null;
r.contains = null;
if (!r.parent) {
r.children = [];
this._wrap();
}
}
t.exports = c;
const f = [ "enc", "parent", "children", "tag", "args", "reverseArgs", "choice", "optional", "any", "obj", "use", "alteredUse", "key", "default", "explicit", "implicit", "contains" ];
c.prototype.clone = function() {
const e = this._baseState, t = {};
f.forEach(function(i) {
t[i] = e[i];
});
const i = new this.constructor(t.parent);
i._baseState = t;
return i;
};
c.prototype._wrap = function() {
const e = this._baseState;
o.forEach(function(t) {
this[t] = function() {
const i = new this.constructor(this);
e.children.push(i);
return i[t].apply(i, arguments);
};
}, this);
};
c.prototype._init = function(e) {
const t = this._baseState;
a(null === t.parent);
e.call(this);
t.children = t.children.filter(function(e) {
return e._baseState.parent === this;
}, this);
a.equal(t.children.length, 1, "Root node can have only one child");
};
c.prototype._useArgs = function(e) {
const t = this._baseState, i = e.filter(function(e) {
return e instanceof this.constructor;
}, this);
e = e.filter(function(e) {
return !(e instanceof this.constructor);
}, this);
if (0 !== i.length) {
a(null === t.children);
t.children = i;
i.forEach(function(e) {
e._baseState.parent = this;
}, this);
}
if (0 !== e.length) {
a(null === t.args);
t.args = e;
t.reverseArgs = e.map(function(e) {
if ("object" != typeof e || e.constructor !== Object) return e;
const t = {};
Object.keys(e).forEach(function(i) {
i == (0 | i) && (i |= 0);
const r = e[i];
t[r] = i;
});
return t;
});
}
};
[ "_peekTag", "_decodeTag", "_use", "_decodeStr", "_decodeObjid", "_decodeTime", "_decodeNull", "_decodeInt", "_decodeBool", "_decodeList", "_encodeComposite", "_encodeStr", "_encodeObjid", "_encodeTime", "_encodeNull", "_encodeInt", "_encodeBool" ].forEach(function(e) {
c.prototype[e] = function() {
const t = this._baseState;
throw new Error(e + " not implemented for encoding: " + t.enc);
};
});
s.forEach(function(e) {
c.prototype[e] = function() {
const t = this._baseState, i = Array.prototype.slice.call(arguments);
a(null === t.tag);
t.tag = e;
this._useArgs(i);
return this;
};
});
c.prototype.use = function(e) {
a(e);
const t = this._baseState;
a(null === t.use);
t.use = e;
return this;
};
c.prototype.optional = function() {
this._baseState.optional = !0;
return this;
};
c.prototype.def = function(e) {
const t = this._baseState;
a(null === t.default);
t.default = e;
t.optional = !0;
return this;
};
c.prototype.explicit = function(e) {
const t = this._baseState;
a(null === t.explicit && null === t.implicit);
t.explicit = e;
return this;
};
c.prototype.implicit = function(e) {
const t = this._baseState;
a(null === t.explicit && null === t.implicit);
t.implicit = e;
return this;
};
c.prototype.obj = function() {
const e = this._baseState, t = Array.prototype.slice.call(arguments);
e.obj = !0;
0 !== t.length && this._useArgs(t);
return this;
};
c.prototype.key = function(e) {
const t = this._baseState;
a(null === t.key);
t.key = e;
return this;
};
c.prototype.any = function() {
this._baseState.any = !0;
return this;
};
c.prototype.choice = function(e) {
const t = this._baseState;
a(null === t.choice);
t.choice = e;
this._useArgs(Object.keys(e).map(function(t) {
return e[t];
}));
return this;
};
c.prototype.contains = function(e) {
const t = this._baseState;
a(null === t.use);
t.contains = e;
return this;
};
c.prototype._decode = function(e, t) {
const i = this._baseState;
if (null === i.parent) return e.wrapResult(i.children[0]._decode(e, t));
let r, a = i.default, s = !0, o = null;
null !== i.key && (o = e.enterKey(i.key));
if (i.optional) {
let r = null;
null !== i.explicit ? r = i.explicit : null !== i.implicit ? r = i.implicit : null !== i.tag && (r = i.tag);
if (null !== r || i.any) {
s = this._peekTag(e, r, i.any);
if (e.isError(s)) return s;
} else {
const r = e.save();
try {
null === i.choice ? this._decodeGeneric(i.tag, e, t) : this._decodeChoice(e, t);
s = !0;
} catch (e) {
s = !1;
}
e.restore(r);
}
}
i.obj && s && (r = e.enterObject());
if (s) {
if (null !== i.explicit) {
const t = this._decodeTag(e, i.explicit);
if (e.isError(t)) return t;
e = t;
}
const r = e.offset;
if (null === i.use && null === i.choice) {
let t;
i.any && (t = e.save());
const r = this._decodeTag(e, null !== i.implicit ? i.implicit : i.tag, i.any);
if (e.isError(r)) return r;
i.any ? a = e.raw(t) : e = r;
}
t && t.track && null !== i.tag && t.track(e.path(), r, e.length, "tagged");
t && t.track && null !== i.tag && t.track(e.path(), e.offset, e.length, "content");
i.any || (a = null === i.choice ? this._decodeGeneric(i.tag, e, t) : this._decodeChoice(e, t));
if (e.isError(a)) return a;
i.any || null !== i.choice || null === i.children || i.children.forEach(function(i) {
i._decode(e, t);
});
if (i.contains && ("octstr" === i.tag || "bitstr" === i.tag)) {
const r = new n(a);
a = this._getUse(i.contains, e._reporterState.obj)._decode(r, t);
}
}
i.obj && s && (a = e.leaveObject(r));
null === i.key || null === a && !0 !== s ? null !== o && e.exitKey(o) : e.leaveKey(o, i.key, a);
return a;
};
c.prototype._decodeGeneric = function(e, t, i) {
const r = this._baseState;
return "seq" === e || "set" === e ? null : "seqof" === e || "setof" === e ? this._decodeList(t, e, r.args[0], i) : /str$/.test(e) ? this._decodeStr(t, e, i) : "objid" === e && r.args ? this._decodeObjid(t, r.args[0], r.args[1], i) : "objid" === e ? this._decodeObjid(t, null, null, i) : "gentime" === e || "utctime" === e ? this._decodeTime(t, e, i) : "null_" === e ? this._decodeNull(t, i) : "bool" === e ? this._decodeBool(t, i) : "objDesc" === e ? this._decodeStr(t, e, i) : "int" === e || "enum" === e ? this._decodeInt(t, r.args && r.args[0], i) : null !== r.use ? this._getUse(r.use, t._reporterState.obj)._decode(t, i) : t.error("unknown tag: " + e);
};
c.prototype._getUse = function(e, t) {
const i = this._baseState;
i.useDecoder = this._use(e, t);
a(null === i.useDecoder._baseState.parent);
i.useDecoder = i.useDecoder._baseState.children[0];
if (i.implicit !== i.useDecoder._baseState.implicit) {
i.useDecoder = i.useDecoder.clone();
i.useDecoder._baseState.implicit = i.implicit;
}
return i.useDecoder;
};
c.prototype._decodeChoice = function(e, t) {
const i = this._baseState;
let r = null, n = !1;
Object.keys(i.choice).some(function(a) {
const s = e.save(), o = i.choice[a];
try {
const i = o._decode(e, t);
if (e.isError(i)) return !1;
r = {
type: a,
value: i
};
n = !0;
} catch (t) {
e.restore(s);
return !1;
}
return !0;
}, this);
return n ? r : e.error("Choice not matched");
};
c.prototype._createEncoderBuffer = function(e) {
return new r(e, this.reporter);
};
c.prototype._encode = function(e, t, i) {
const r = this._baseState;
if (null !== r.default && r.default === e) return;
const n = this._encodeValue(e, t, i);
return void 0 === n || this._skipDefault(n, t, i) ? void 0 : n;
};
c.prototype._encodeValue = function(e, t, r) {
const n = this._baseState;
if (null === n.parent) return n.children[0]._encode(e, t || new i());
let a = null;
this.reporter = t;
if (n.optional && void 0 === e) {
if (null === n.default) return;
e = n.default;
}
let s = null, o = !1;
if (n.any) a = this._createEncoderBuffer(e); else if (n.choice) a = this._encodeChoice(e, t); else if (n.contains) {
s = this._getUse(n.contains, r)._encode(e, t);
o = !0;
} else if (n.children) {
s = n.children.map(function(i) {
if ("null_" === i._baseState.tag) return i._encode(null, t, e);
if (null === i._baseState.key) return t.error("Child should have a key");
const r = t.enterKey(i._baseState.key);
if ("object" != typeof e) return t.error("Child expected, but input is not object");
const n = i._encode(e[i._baseState.key], t, e);
t.leaveKey(r);
return n;
}, this).filter(function(e) {
return e;
});
s = this._createEncoderBuffer(s);
} else if ("seqof" === n.tag || "setof" === n.tag) {
if (!n.args || 1 !== n.args.length) return t.error("Too many args for : " + n.tag);
if (!Array.isArray(e)) return t.error("seqof/setof, but data is not Array");
const i = this.clone();
i._baseState.implicit = null;
s = this._createEncoderBuffer(e.map(function(i) {
const r = this._baseState;
return this._getUse(r.args[0], e)._encode(i, t);
}, i));
} else if (null !== n.use) a = this._getUse(n.use, r)._encode(e, t); else {
s = this._encodePrimitive(n.tag, e);
o = !0;
}
if (!n.any && null === n.choice) {
const e = null !== n.implicit ? n.implicit : n.tag, i = null === n.implicit ? "universal" : "context";
null === e ? null === n.use && t.error("Tag could be omitted only for .use()") : null === n.use && (a = this._encodeComposite(e, o, i, s));
}
null !== n.explicit && (a = this._encodeComposite(n.explicit, !1, "context", a));
return a;
};
c.prototype._encodeChoice = function(e, t) {
const i = this._baseState, r = i.choice[e.type];
r || a(!1, e.type + " not found in " + JSON.stringify(Object.keys(i.choice)));
return r._encode(e.value, t);
};
c.prototype._encodePrimitive = function(e, t) {
const i = this._baseState;
if (/str$/.test(e)) return this._encodeStr(t, e);
if ("objid" === e && i.args) return this._encodeObjid(t, i.reverseArgs[0], i.args[1]);
if ("objid" === e) return this._encodeObjid(t, null, null);
if ("gentime" === e || "utctime" === e) return this._encodeTime(t, e);
if ("null_" === e) return this._encodeNull();
if ("int" === e || "enum" === e) return this._encodeInt(t, i.args && i.reverseArgs[0]);
if ("bool" === e) return this._encodeBool(t);
if ("objDesc" === e) return this._encodeStr(t, e);
throw new Error("Unsupported tag: " + e);
};
c.prototype._isNumstr = function(e) {
return /^[0-9 ]*$/.test(e);
};
c.prototype._isPrintstr = function(e) {
return /^[A-Za-z0-9 '()+,-./:=?]*$/.test(e);
};
}, {
"../base/buffer": 3,
"../base/reporter": 6,
"minimalistic-assert": 142
} ],