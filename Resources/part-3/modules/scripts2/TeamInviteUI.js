TeamInviteUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "cfe9eyGFbJLiYeZuXZ/NTqH", "TeamInviteUI");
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
o.TeamInviteUI = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/models/CopyTeamModel"), c = t("../../../scripts/core/ui/mgrs/PopUpMgr"), l = t("../../../scripts/models/RoleOtherInfo"), p = cc._decorator.ccclass, h = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefatName = "fuben/yaoqing";
e.teamID = 0;
e.txtAy = [];
e.frame1_b1 = null;
e.frame1_b2 = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.txtAy.push(this.getPathByNode("frame1/teamNode/label4").getComponent(cc.Label));
this.txtAy.push(this.getPathByNode("frame1/teamNode/label5").getComponent(cc.Label));
this.txtAy.push(this.getPathByNode("frame1/teamNode/label6").getComponent(cc.Label));
this.txtAy.push(this.getPathByNode("frame1/teamNode/label7").getComponent(cc.Label));
this.frame1_b1 = this.getPathByNode("frame1/b1");
this.addButtonListen(this.frame1_b1, this, this.onTipCallBack, 0);
this.frame1_b2 = this.getPathByNode("frame1/b2");
this.addButtonListen(this.frame1_b2, this, this.onTipCallBack, 1);
};
e.prototype.setData = function(t) {
this.teamID = t.TeamId;
this.txtAy[0].string = l.RoleOtherInfo.changeInputWordStr(t.TeamLeaderName);
this.txtAy[1].string = t.TeamProgress + "%";
this.txtAy[2].string = t.TeamLength + "/" + t.TeamCapacity;
this.txtAy[3].string = t.TeamDeclaration;
};
e.prototype.onTipCallBack = function(t) {
var e = t.node.tag1;
a.CopyTeamModel.reqInviteAnswer(this.teamID, e);
c.PopUpMgr.removePopUp(this.node);
};
return n([ p ], e);
}(r.UIComponent);
o.TeamInviteUI = h;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/CopyTeamModel": void 0,
"../../../scripts/models/RoleOtherInfo": void 0
} ],