UseItemAction: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "ac6ecKSL0tIBY8uUfhNfSu+", "UseItemAction");
var i, n = this && this.__extends || (i = function(t, e) {
return (i = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && (t[o] = e[o]);
})(t, e);
}, function(t, e) {
i(t, e);
function o() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (o.prototype = e.prototype, new o());
});
Object.defineProperty(o, "__esModule", {
value: !0
});
o.UseItemAction = void 0;
var r = function(t) {
n(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.takeActions = function() {
var t = this.item, e = t[5], o = t[4];
this.btPanel.processUsedItem(e, this.performer.id);
if (o == this.performer.id) return this.performer.useMedicine(e, t[6], t[7], t[8]);
var i = this.actorDic[o];
return this.performer.castItem(i, e).then(function() {
return 12 == t.length ? i.useMedicine(e, t[6], t[7], t[8]).then(function() {
i.resetLive();
}) : i.useMedicine(e, t[6], t[7], t[8]);
});
};
return e;
}(t("./ActionBase").ActionBase);
o.UseItemAction = r;
cc._RF.pop();
}, {
"./ActionBase": "ActionBase"
} ],