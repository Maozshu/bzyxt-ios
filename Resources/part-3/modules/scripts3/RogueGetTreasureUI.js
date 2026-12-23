RogueGetTreasureUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "17435RrKlVJnYvXFy60CbRk", "RogueGetTreasureUI");
var i, s = this && this.__extends || (i = function(t, e) {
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
}), n = this && this.__decorate || function(t, e, o, i) {
var s, n = arguments.length, r = n < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, e, o, i); else for (var a = t.length - 1; a >= 0; a--) (s = t[a]) && (r = (n < 3 ? s(r) : n > 3 ? s(e, o, r) : s(e, o)) || r);
return n > 3 && r && Object.defineProperty(e, o, r), r;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.RogueGetTreasureUI = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/gameconfigs/CFMgr"), p = t("../../utils3/RogueUtil"), l = cc._decorator, h = l.ccclass, u = l.property, d = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "rogue/RogueGetTreasureUI";
e.content = null;
e.item = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.item.removeFromParent(!1);
for (var e = 0; e < this.data.length; e++) {
var o = cc.instantiate(this.item);
this.addButtonListen(o.getChildByName("tip"), this, this.onClickName, this.data[e].id);
var i = c.getItem(this.data[e].id, "rogue_item");
o.getChildByName("name").color = p.RogueUtil.getColor(i.rare);
o.getChildByName("name").getComponent(cc.Label).string = a.getText(i.name);
this.addButtonListen(o.getChildByName("name"), this, this.onClickName, this.data[e].id);
o.getChildByName("num").getComponent(cc.Label).string = this.data[e].num.toString();
this.content.addChild(o);
}
};
e.prototype.onClickName = function(t) {
var e = c.getItem(t.node.tag1, "rogue_item");
p.RogueUtil.showTreasureDes(a.getText(e.description));
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.item.destroy();
};
n([ u(cc.Node) ], e.prototype, "content", void 0);
n([ u(cc.Node) ], e.prototype, "item", void 0);
return n([ h ], e);
}(r.UIComponent);
o.RogueGetTreasureUI = d;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../utils3/RogueUtil": "RogueUtil"
} ],