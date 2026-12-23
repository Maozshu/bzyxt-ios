RogueGetUpdateTreasureUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "b51a7gF/W5BzaYiC2LHOQQI", "RogueGetUpdateTreasureUI");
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
o.RogueGetUpdateTreasureUI = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/gameconfigs/CFMgr"), p = t("../../utils3/RogueUtil"), l = cc._decorator, h = l.ccclass, u = l.property, d = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "rogue/RogueGetUpdateTreasureUI";
e.scrollView = null;
e.content = null;
e.item = null;
e.scrollView2 = null;
e.content2 = null;
e.item2 = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.item.removeFromParent(!1);
this.item2.removeFromParent(!1);
var e = this.data.length, o = this.scrollView.getContentSize();
this.scrollView.setContentSize(cc.size(o.width, 45 * e));
this.scrollView2.setContentSize(cc.size(o.width, 45 * e));
this.scrollView.getChildByName("view").setContentSize(cc.size(o.width, 45 * e));
this.scrollView2.getChildByName("view").setContentSize(cc.size(o.width, 45 * e));
for (var i = 0; i < this.data.length; i++) {
var s = cc.instantiate(this.item);
this.addButtonListen(s.getChildByName("tip"), this, this.onClickName, this.data[i].oldid);
var n = c.getItem(this.data[i].oldid, "rogue_item");
s.getChildByName("name").color = p.RogueUtil.getColor(n.rare);
s.getChildByName("name").getComponent(cc.Label).string = a.getText(n.name);
this.addButtonListen(s.getChildByName("name"), this, this.onClickName, this.data[i].oldid);
this.content.addChild(s);
var r = cc.instantiate(this.item2);
this.addButtonListen(s.getChildByName("tip"), this, this.onClickName, this.data[i].newid);
var l = c.getItem(this.data[i].newid, "rogue_item");
r.getChildByName("name").color = p.RogueUtil.getColor(l.rare);
r.getChildByName("name").getComponent(cc.Label).string = a.getText(l.name);
this.addButtonListen(r.getChildByName("name"), this, this.onClickName, this.data[i].newid);
this.content2.addChild(r);
}
};
e.prototype.onClickName = function(t) {
var e = c.getItem(t.node.tag1, "rogue_item");
p.RogueUtil.showTreasureDes(a.getText(e.description));
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.item.destroy();
this.item2.destroy();
};
n([ u(cc.Node) ], e.prototype, "scrollView", void 0);
n([ u(cc.Node) ], e.prototype, "content", void 0);
n([ u(cc.Node) ], e.prototype, "item", void 0);
n([ u(cc.Node) ], e.prototype, "scrollView2", void 0);
n([ u(cc.Node) ], e.prototype, "content2", void 0);
n([ u(cc.Node) ], e.prototype, "item2", void 0);
return n([ h ], e);
}(r.UIComponent);
o.RogueGetUpdateTreasureUI = d;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../utils3/RogueUtil": "RogueUtil"
} ],