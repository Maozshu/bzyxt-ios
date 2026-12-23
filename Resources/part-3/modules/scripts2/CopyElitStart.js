CopyElitStart: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "875c693umhNmpplAe+MHwA7", "CopyElitStart");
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
o.CopyElitStart = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/models/CopyFightModel"), c = t("../../../scripts/gameconfigs/CFMgr"), l = t("../../../scripts/gameconfigs/LangMgr"), p = t("../../../scripts/core/ui/mgrs/PopUpMgr"), h = t("../../../scripts/gui/uicomponents/Alert"), d = t("../../../scripts/models/CopyTeamModel"), u = t("../../../scripts/mgrs/BundleMgr"), g = t("../../../scripts/mgrs/LayerMgr"), f = cc._decorator, m = f.ccclass, v = (f.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "fuben/shuoming";
e.copyShowData = {};
e.titleDes = null;
e.otherText = null;
e.otherText1 = null;
e.timeText = null;
e.itemText = null;
e.progressText = null;
e.frame1_explain = null;
e.frame1_Esc = null;
e.frame1_b2 = null;
e.frame1_b3 = null;
e.frame1_B_rank1 = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.titleDes = this.getPathByNode("frame1/frame2/label1").getComponent(cc.Label);
this.otherText = this.getPathByNode("frame1/label2").getComponent(cc.Label);
this.otherText1 = this.getPathByNode("frame1/label3").getComponent(cc.Label);
this.timeText = this.getPathByNode("frame1/choose3").getComponent(cc.Label);
this.itemText = this.getPathByNode("frame1/choose1").getComponent(cc.Label);
this.progressText = this.getPathByNode("frame1/choose2").getComponent(cc.Label);
this.frame1_explain = this.getPathByNode("frame1/explain");
this.frame1_Esc = this.getPathByNode("frame1/Esc");
this.frame1_b2 = this.getPathByNode("frame1/b2");
this.frame1_b3 = this.getPathByNode("frame1/b3");
this.frame1_B_rank1 = this.getPathByNode("frame1/B_rank1");
this.addButtonListen(this.frame1_explain, this, this.onTipCallBack);
this.addButtonListen(this.frame1_Esc, this, this.onCloseEvent);
this.addButtonListen(this.frame1_b2, this, this.onEnterCopy);
this.addButtonListen(this.frame1_b3, this, this.onResetCopy);
this.addButtonListen(this.frame1_B_rank1, this, this.onRankCallBack);
};
e.prototype.start = function() {
var t = a.CopyFightModel.copyType, e = c.getCopyConstData(t);
this.copyShowData = e;
this.titleDes.string = l.getText(e.Interface);
this.otherText.string = l.getText(3353);
this.timeText.string = l.getText(3352) + a.CopyFightModel.roleCopyTimeNum.toString();
var o = e.item[0], i = e.item[1], s = c.getItem(o, "item");
this.itemText.string = (l.getText(3390) + ": " + l.getText(s.Name) + " x" + i).toString();
this.progressText.string = (l.getText(3365) + ": " + a.CopyFightModel.teamCopyProgress + "%").toString();
0 == e.Sharingtips ? this.otherText1.string = "" : this.otherText1.string = l.getText(e.Sharingtips);
};
e.prototype.onCloseEvent = function() {
p.PopUpMgr.removePopUp(this.node);
};
e.prototype.onTipCallBack = function() {
h.default.show(l.getText(this.copyShowData.sigh));
};
e.prototype.onEnterCopy = function() {
p.PopUpMgr.removePopUp(this.node);
a.CopyFightModel.reqOnEnterCopyMap();
};
e.prototype.onResetCopy = function() {
var t = d.CopyTeamModel.teamBrief;
if (t.hasOwnProperty("TeamId") && parseInt(t.TeamId) > 0) h.default.show(l.getText(3640)); else {
var e = this;
h.default.show(l.getText("3439"), [ {
flag: 0,
name: l.getText("332")
}, {
flag: 1,
name: l.getText("333")
} ], function(t) {
if (0 == t) {
p.PopUpMgr.removePopUp(e.node);
a.CopyFightModel.reqResetTeamCopy();
}
});
}
};
e.prototype.onRankCallBack = function() {
u.default.prefabs.load("fuben/Rank", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
p.PopUpMgr.addPopUp(o, g.LayerMgr.popUpLayer);
});
};
return n([ m ], e);
}(r.UIComponent));
o.CopyElitStart = v;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/models/CopyFightModel": void 0,
"../../../scripts/models/CopyTeamModel": void 0
} ],