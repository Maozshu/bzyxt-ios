EscAction: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "92ad3ggA8VApZqnr9aHhk4k", "EscAction");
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
o.EscAction = void 0;
var r = t("./ActionBase"), a = t("../../../gameconfigs/LangMgr"), s = function(t) {
n(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.takeActions = function() {
var t = this.item, e = this.actorDic[t[4]], o = t[5];
return this.performer.escape(o).then(function() {
o || e.bubbleUpLabel(a.getText(7776016));
});
};
return e;
}(r.ActionBase);
o.EscAction = s;
cc._RF.pop();
}, {
"../../../gameconfigs/LangMgr": "LangMgr",
"./ActionBase": "ActionBase"
} ],