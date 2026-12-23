RogueCheckNpc: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "422a0tI/P9LiLmZbOJgyWDO", "RogueCheckNpc");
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
o.RogueCheckNpc = void 0;
var r = t("../../../../scripts/gameconfigs/LangMgr"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/gameconfigs/GlobalData"), p = t("../../../../scripts/gui/uicomponents/UIComponent"), l = t("../../../../scripts/models/IntimacyModel"), h = t("../../../../scripts/models/SkillTable"), u = t("../../../../scripts/models/RoleOtherInfo"), d = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), g = t("../../../../scripts/models/UserModel"), m = t("../../../utils3/RogueUtil"), f = cc._decorator.ccclass, y = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "rogue/crossLevel/RogueCheckNpc";
e.npcData = {};
e.sprite_labelName = null;
e.nameLabel = null;
e.eliteLayout = null;
e.elite = null;
e.cover = null;
e.tip = null;
e.tipBox = null;
e.sprite_button = null;
e.out = cc.v3();
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.sprite_labelName = this.getPathByNode("sprite/labelName");
this.nameLabel = this.getPathByNode("sprite/label");
this.eliteLayout = this.getPathByNode("sprite/eliteLayout");
this.elite = this.getPathByNode("sprite/eliteLayout/elite");
this.elite.removeFromParent(!1);
this.cover = this.getPathByNode("cover");
this.tipBox = this.getPathByNode("cover/frame");
this.tip = this.getPathByNode("cover/frame/label").getComponent(cc.Label);
this.sprite_button = this.getPathByNode("sprite/button");
this.addButtonListen(this.cover, this, this.onClickCover);
this.addButtonListen(this.sprite_button, this, this.onClickEvent);
};
e.prototype.onClickEvent = function() {
d.PopUpMgr.removePopUp(this.node);
};
e.prototype.onClickCover = function() {
this.cover.active = !1;
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.elite.destroy();
};
e.prototype.start = function() {
this.sprite_labelName.getComponent(cc.Label).string = r.getText(this.npcData.NpcName);
this.nameLabel.getComponent(cc.Label).string = this.setRogueBossNpcData(this.npcData);
this.eliteLayout.destroyAllChildren();
if (4001 != m.RogueUtil.getCurMapType()) for (var t = m.RogueUtil.getNowElites(), e = 0; e < t.length; e++) {
var o = cc.instantiate(this.elite), i = a.getItem(t[e], "rogue_elite");
this.setSpriteFrame(o.getChildByName("pic"), "ui/rogue/" + i.icon);
o.getChildByName("name").getComponent(cc.Label).string = r.getText(i.name);
this.addButtonListen(o, this, this.onClickElite, r.getText(i.description));
this.eliteLayout.addChild(o);
}
};
e.prototype.onClickElite = function(t) {
this.cover.active = !0;
this.tip.overflow = cc.Label.Overflow.NONE;
this.tip.string = t.node.tag1;
this.tip._forceUpdateRenderData();
var e = this.tip.node.width + 30, o = this.tip.node.height + 30;
if (e > 300) {
this.tip.overflow = cc.Label.Overflow.RESIZE_HEIGHT;
this.tip.node.width = 300;
this.tip._forceUpdateRenderData();
e = this.tip.node.width + 30;
o = this.tip.node.height + 30;
}
this.tipBox.setContentSize(e, o);
t.node.convertToWorldSpaceAR(cc.v2(0, 70), this.out);
this.out.x - e / 2 < 0 && (this.out.x = e / 2);
this.cover.convertToNodeSpaceAR(this.out, this.out);
this.tipBox.setPosition(this.out.x, this.out.y);
};
e.prototype.setNpcID = function(t) {
this.npcData = t;
};
e.prototype.getSkillName = function(t) {
var e = a.getItem(t, "skill");
return r.getText(e.Name);
};
e.prototype.getSkillNameS = function() {
return this.getSkillName(this.npcData.jineng[0]) + "," + this.getSkillName(this.npcData.qinggong[0]) + "," + this.getSkillName(this.npcData.neigong[0]);
};
e.prototype.setRogueBossNpcData = function(t) {
for (var e, o = 0 == parseInt(t.Age) ? r.getText(69226) : r.getText("96"), i = l.default.getIntimacy(t.NpcID), s = a.likenessArr, n = 0; n < s.length; ++n) if (i < (v = s[n]).Likability[1]) {
e = v.Description;
break;
}
o = (o = (o = (o = o.replace(/\[30\]/, r.getText(e))).replace(/\[16\]/g, "")).replace(/\[11\]/g, r.getText(t.NpcName))).replace(/\[12\]/g, r.getText(t.Age));
var p = h.SkillTable.getSkillLevel(g.UserModel.entity.attackSkillEquipped), d = a.getConstByID("1") + a.getConstByID("47") * Math.pow(p, a.getConstByID("48")), m = (t.exp - g.UserModel.entity.exp) / d;
m > 50 && (m = 50);
m < -50 && (m = -50);
for (var f = 0, y = 1; a.getTable("experience").hasOwnProperty(y); ++y) {
var v;
if (m <= (v = a.getItem(y, "experience")).TopLimit) {
f = v.Description;
break;
}
}
f && (o = o.replace(/\[1\]/, r.getText(f)));
var _ = t.jineng[1];
t.qinggong[1] > _ && (_ = t.qinggong[1]);
t.neigong[1] > _ && (_ = t.neigong[1]);
(_ += u.RoleOtherInfo.reBirthTime * a.getConstByID("88")) > c.maxSkillLevel && (_ = c.maxSkillLevel);
0 == _ && (_ = 1);
var M = a.getItem(parseInt(_), "level");
o = o.replace(/\[13\]/g, r.getText(M.SkillEvaluate));
var C, I = a.getItem(t.Weapon, "item"), b = 0;
if (I) for (y = 1; ;++y) {
var N = "Property" + y;
if (!I.hasOwnProperty(N) || 0 == I[N]) break;
if (9 == I[N]) {
b = I["Data" + y];
break;
}
}
C = 0 == b ? r.getText(431) : b < 14 ? r.getText(432) : b < 20 ? r.getText(433) : b < 40 ? r.getText(434) : r.getText(435);
return (o = o.replace(/\[14\]/g, C)).replace(/\[15\]/g, this.getSkillNameS());
};
return n([ f ], e);
}(p.UIComponent);
o.RogueCheckNpc = y;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/GlobalData": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/models/IntimacyModel": void 0,
"../../../../scripts/models/RoleOtherInfo": void 0,
"../../../../scripts/models/SkillTable": void 0,
"../../../../scripts/models/UserModel": void 0,
"../../../utils3/RogueUtil": "RogueUtil"
} ],