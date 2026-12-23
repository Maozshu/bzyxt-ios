MessageCenter: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "c827b2nEFZN9ZUHRE967jg4", "MessageCenter");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.MessageCenter = void 0;
var i = function() {
function t() {
this.dict = new Map();
}
t.prototype.on = function(t, e, o) {
void 0 === o && (o = null);
this.dict.has(t) || this.dict.set(t, []);
for (var i = this.dict.get(t), n = 0, r = i.length; n < r; n++) if (i[n][0] == e && i[n][1] == o) return;
i.push([ e, o ]);
};
t.prototype.off = function(t, e, o) {
void 0 === o && (o = null);
if (this.dict.has(t)) {
for (var i = this.dict.get(t), n = i.length, r = 0; r < n; r++) if (i[r][0] == e && i[r][1] == o) {
i.splice(r, 1);
break;
}
0 == i.length && this.dict.delete(t);
}
};
t.prototype.removeAll = function(t) {
this.dict.forEach(function(e, o, i) {
for (var n = e.length - 1; n >= 0; --n) e[n][1] === t && e.splice(n, 1);
0 == e.length && i.delete(o);
});
};
t.prototype.dispatch = function(t, e) {
void 0 === e && (e = null);
if (this.dict.has(t)) for (var o = this.dict.get(t), i = o.length, n = 0; n < i; ) {
var r = o[n];
r[0].call(r[1], t, e);
if ((null == o ? void 0 : o.length) !== i) {
i = o.length;
--n;
}
++n;
}
};
t.prototype.cleanup = function() {
this.dict = new Map();
};
return t;
}();
o.MessageCenter = new i();
cc._RF.pop();
}, {} ],