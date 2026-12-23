SquareSeat: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "25042LQVNFLBZ8W3y0Jo8Sj", "SquareSeat");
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
o.SquareSeat = void 0;
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/core/ui/mgrs/PopUpMgr"), l = t("../../../scripts/mgrs/LayerMgr"), p = t("../../../scripts/gui/uicomponents/UIComponent"), h = t("../../../scripts/models/SchoolSquareModel"), d = t("../../../scripts/models/vos/RoleBaseInfo"), u = t("../../../scripts/models/MultiPlayerModel"), g = cc._decorator.ccclass, f = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.btn = null;
e.nameLabel = null;
e.bg = null;
e.sect = 0;
e.npcID = 0;
return e;
}
e.prototype.onLoad = function() {
var e = this;
t.prototype.onLoad.call(this);
this.btn = this.getPathByNode("Bg/button");
this.btn.active = !1;
this.addButtonListen(this.btn, this, this.onClick);
this.nameLabel = this.getPathByNode("Bg/name");
this.bg = this.getPathByNode("Bg");
this.node.setContentSize(cc.view.getVisibleSize());
this.node.on(cc.Node.EventType.TOUCH_END, function(t) {
t.stopPropagation();
c.PopUpMgr.removePopUp(e.node);
}, this);
};
e.prototype.start = function() {
var t = r.getItem(this.npcID, "npc");
this.nameLabel.getComponent(cc.Label).string = a.getText(t.NpcName);
h.SchoolSquareModel.sitDown || (h.SchoolSquareModel.intoSchool == d.RoleBaseInfo.school ? h.SchoolSquareModel.roleSchoolLevel == this.sect && h.SchoolSquareModel.roleSchoolLevel > 3 && (h.SchoolSquareModel.isOpenLGBtn || (this.btn.active = !0)) : h.SchoolSquareModel.intoSchool == h.SchoolSquareModel.roleOfficeSchool && h.SchoolSquareModel.roleSchoolLevel == this.sect && 3 == h.SchoolSquareModel.roleSchoolLevel && (h.SchoolSquareModel.isOpenLGBtn || (this.btn.active = !0)));
};
e.prototype.onClick = function() {
h.SchoolSquareModel.standNpcId = this.npcID;
var t = h.SchoolSquareModel.schoolNpcsPos[h.SchoolSquareModel.standNpcId];
u.MultiPlayerModel.reqMoveMap(t);
h.SchoolSquareModel.reqRoleSeatOp(!0, h.SchoolSquareModel.standNpcId);
c.PopUpMgr.removePopUp(this.node);
};
e.prototype.getRoleControlPos = function(t) {
this.npcID = this.data.npcID;
var e = r.getSectSeatData(this.npcID);
this.sect = e.sect;
var o = t.convertToWorldSpaceAR(cc.v3(0, 100, 0)), i = this.node.convertToNodeSpaceAR(o);
i.x -= l.LayerMgr.camera.node.position.x;
i.y -= l.LayerMgr.camera.node.position.y;
this.bg.setPosition(i);
};
return n([ g ], e);
}(p.UIComponent);
o.SquareSeat = f;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/models/MultiPlayerModel": void 0,
"../../../scripts/models/SchoolSquareModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0
} ],