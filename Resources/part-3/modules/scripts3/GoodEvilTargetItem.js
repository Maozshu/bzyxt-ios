GoodEvilTargetItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "30fb6NYFt5PjJlSeKkLJrJL", "GoodEvilTargetItem");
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
o.GoodEvilTargetItem = void 0;
var r = t("../../../../scripts/core/events/MessageCenter"), a = t("../../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../../scripts/utils/EvName"), p = t("../../../model3/GoodEvilModel"), l = t("../../../gamescenes3/maputils3/GoodEvilUtil"), h = t("../../../../scripts/gameconfigs/CFMgr"), u = t("../../../../scripts/gameconfigs/LangMgr"), d = t("../../../../scripts/models/vos/RoleBaseInfo"), g = t("../../../../scripts/mgrs/SoundMgr"), m = t("../../../../scripts/gameconfigs/AppData"), f = cc._decorator, y = f.ccclass, v = f.property, _ = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.btn = null;
e.enemy = null;
e.layout = null;
e.star = null;
e.playerPic = null;
e.npcPic = null;
e.nameLabel = null;
e.num = null;
e.type = 0;
e.id = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.star.removeFromParent(!1);
this.type = this.data.type;
this.id = this.data.id;
this.nameLabel = this.getPathByNode("name").getComponent(cc.Label);
this.num = this.getPathByNode("num").getComponent(cc.Label);
this.addButtonListen(this.btn, this, this.onClick);
var e = d.RoleBaseInfo.goodEvilCamp == d.RoleBaseInfo.goodCamp ? "paper_a_s" : "paper_b_s", o = "ui/ge/ge1_UI";
m.lang == m.L_EN && (o += "_en");
this.setSpriteFrameName(this.node, o, e);
1 == this.type ? this.refreshPlayer() : 2 == this.type && this.refreshNpc();
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.star.destroy();
};
e.prototype.refreshNpc = function() {
var t = p.GoodEvilModel.npcTargets[this.id], e = h.getItem(t.npcId, "npc");
l.GoodEvilUtil.setLvStars(t.level, this.layout, this.star, this);
l.GoodEvilUtil.setNpcFace(this, this.npcPic, t);
this.nameLabel.string = u.getText(e.NpcName);
this.num.string = t.score.toString();
};
e.prototype.refreshPlayer = function() {
var t = p.GoodEvilModel.playerTargets[this.id], e = t.ohterInfo;
l.GoodEvilUtil.setLvStars(t.level, this.layout, this.star, this);
this.enemy.active = t.isRevenge;
l.GoodEvilUtil.setPlayerFace(this.playerPic, p.GoodEvilModel.playerTargets[this.id]);
this.nameLabel.string = e.name;
this.num.string = t.score;
};
e.prototype.showDetail = function() {
g.SoundMgr.playEffect("ge_detail");
r.MessageCenter.dispatch(c.EvName.GOOD_EVIL_SHOW_DETAIL, this.data);
};
e.prototype.onClick = function() {
var t = this;
if (1 == this.type) {
var e = p.GoodEvilModel.playerTargets[this.id];
p.GoodEvilModel.checkTarget(1, function() {
t.showDetail();
}, e.ohterInfo.id, 1);
} else 2 == this.type && this.showDetail();
};
n([ v(cc.Node) ], e.prototype, "btn", void 0);
n([ v(cc.Node) ], e.prototype, "enemy", void 0);
n([ v(cc.Node) ], e.prototype, "layout", void 0);
n([ v(cc.Node) ], e.prototype, "star", void 0);
n([ v(cc.Node) ], e.prototype, "playerPic", void 0);
n([ v(cc.Node) ], e.prototype, "npcPic", void 0);
return n([ y ], e);
}(a.UIComponent);
o.GoodEvilTargetItem = _;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/gameconfigs/AppData": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/SoundMgr": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../gamescenes3/maputils3/GoodEvilUtil": "GoodEvilUtil",
"../../../model3/GoodEvilModel": "GoodEvilModel"
} ],