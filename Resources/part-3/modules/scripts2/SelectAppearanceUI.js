SelectAppearanceUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "2ffcazoExBNAJ7ZQB/p52W1", "SelectAppearanceUI");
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
o.SelectAppearanceUI = void 0;
var r = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/gameconfigs/LangMgr"), l = t("../../../../scripts/mgrs/BundleMgr"), p = t("../../../../scripts/utils/MadUtils"), h = t("../../../../scripts/models/TalkDataModel"), d = t("../../../../scripts/models/vos/RoleBaseInfo"), u = t("../../../../scripts/gui/uicomponents/UIComponent"), g = t("../../../../scripts/gui/uicomponents/Alert"), f = t("../../../../scripts/models/ChangeBirthModel"), m = t("../../../../scripts/mgrs/LayerMgr"), v = t("../../../../scripts/core/events/MessageCenter"), y = t("../../../../scripts/utils/EvName"), I = cc._decorator, b = I.ccclass, C = I.property, _ = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.imageNode = null;
e.goldText = null;
e.btnLabel = null;
e.toggleContainer = null;
e.itemTemplate = null;
e.appearId = 0;
e.appearArr = [];
e.dressScript = null;
e.former = null;
e.type = 0;
e.prefabName = "Login/SelectAppearanceUI";
return e;
}
e.prototype.start = function() {
this.btnLabel.node.color = cc.color(150, 150, 150, 255);
var t = f.ChangeBirthModel.appearId;
0 == this.type && h.talkDataModel.reqTalkData(h.TalkDataEnum.Choice_Appearance);
var e = d.RoleBaseInfo.appearId;
this.setAppearArr(e);
var o = 0;
if (1 == this.type) o = parseInt(a.getItem(e, "creat_role").Price); else if (t > 0) {
var i = f.ChangeBirthModel.sexId;
e = t;
d.RoleBaseInfo.sexId != i && (e = 0 == i ? t + 10 : t - 10);
for (var s = 0; s < this.appearArr.length; s++) if (e < this.appearArr[s]) {
this.appearArr[s] = e;
this.appearArr.splice(s + 1, this.appearArr.length - s - 1);
} else e == this.appearArr[s] && this.appearArr.splice(s + 1, this.appearArr.length - s - 1);
o = parseInt(a.getItem(e, "creat_role").Price);
}
var n = this.appearArr.length, r = -1;
for (s = 0; s < n; s++) if (cc.isValid(this.toggleContainer)) {
var l = cc.instantiate(this.itemTemplate);
l.active = !0;
this.toggleContainer.addChild(l);
1 == n ? l.setPosition(0, 0) : l.setPosition(0, 30 * n - 60 * s * n / (n - 1));
var p = l.getComponent(cc.Toggle), u = a.getItem(this.appearArr[s], "creat_role"), g = l.getChildByName("label").getComponent(cc.Label), m = l.getChildByName("money").getComponent(cc.Label), v = parseInt(u.Price) - o;
p.checkEvents[0].customEventData = String(s);
g.string = c.getText(this.appearArr[s]);
m.string = String(v > 0 ? v : 0);
if (1 == this.type) {
if (this.appearArr[s] == e) {
r = s;
g.string = c.getText(7228);
p.isChecked = !0;
}
} else {
this.appearArr[s] == e && (g.string = c.getText(7228));
p.isChecked = s == n - 1;
r = s;
s == n - 1 && (this.former = p);
}
}
this.onSelectAppear(this.former, r);
};
e.prototype.setAppearArr = function(t) {
if (1 == this.type) {
var e = f.ChangeBirthModel.nBirthIdId;
0 == e && (e = f.ChangeBirthModel.birthIdId);
switch (e) {
case 279:
this.appearArr = [ 292, 294, 297, 300 ];
break;

case 280:
this.appearArr = [ 293, 296, 298, 300 ];
break;

case 281:
this.appearArr = [ 295, 297, 299, 301 ];
break;

case 282:
this.appearArr = [ 296, 298, 299, 301 ];
break;

case 283:
this.appearArr = [ 302, 304, 307, 310 ];
break;

case 284:
this.appearArr = [ 303, 306, 308, 310 ];
break;

case 285:
this.appearArr = [ 305, 307, 309, 311 ];
break;

case 286:
this.appearArr = [ 306, 308, 309, 311 ];
}
for (var o = !0, i = 0; i < this.appearArr.length; i++) {
if (this.appearArr[i] == t) {
this.appearArr.splice(i + 1, this.appearArr.length - i - 1);
o = !1;
break;
}
if (this.appearArr[i] > t) {
o = !1;
this.appearArr.splice(i, this.appearArr.length - i, t);
break;
}
}
o && this.appearArr.splice(this.appearArr.length, 0, t);
} else 0 == d.RoleBaseInfo.sexId ? this.appearArr = [ 298, 301 ] : this.appearArr = [ 308, 311 ];
};
e.prototype.onClick = function() {};
e.prototype.onToggled = function(t, e) {
1 == t.isChecked ? this.onSelectAppear(t, parseInt(e)) : this.former = t;
};
e.prototype.onSelectAppear = function(t, e) {
var o = this, i = a.getItem(this.appearArr[e], "creat_role"), s = parseInt(i.Price);
if (1 == this.type) {
var n = f.ChangeBirthModel.nBirthIdId > 0 ? f.ChangeBirthModel.nBirthIdId : f.ChangeBirthModel.birthIdId, r = a.getItem(n, "creat_role"), h = a.getItem(f.ChangeBirthModel.birthIdId, "creat_role"), u = a.getItem(f.ChangeBirthModel.appearId, "creat_role");
s += parseInt(r.Price) - parseInt(h.Price) - parseInt(u.Price);
} else if (f.ChangeBirthModel.appearId > 0) {
u = a.getItem(f.ChangeBirthModel.appearId, "creat_role");
s -= parseInt(u.Price);
}
if (s > d.RoleBaseInfo.gold && 0 == this.type && this.former) {
this.former.isChecked = !0;
t.isChecked = !1;
g.default.show(c.getText(288));
} else {
this.former = t;
if (this.appearId != this.appearArr[e]) {
this.appearId = this.appearArr[e];
var m = a.getCreateRole(this.appearId).Award[1];
this.dressScript ? this.dressScript.changePreviewFace(m) : l.default.prefabs.load("home/RoleDressUI", cc.Prefab, function(t, e) {
var i = cc.instantiate(e);
i.active = !1;
o.dressScript = i.addComponent("RoleDressUI");
i.setPosition(-160, -160);
var s = p.calAppearance(10, 0, m), n = {
bValue: p.calBody(0),
fValue: s,
equipments: {
1: 0,
2: 0,
3: 0,
4: 0,
5: 0,
6: 0,
7: 0
},
equips: {}
};
o.dressScript.setDressData(n, -1, 0);
o.imageNode && o.imageNode.addChild(i);
i.active = !0;
});
this.goldText.string = String(d.RoleBaseInfo.gold - s > 0 ? d.RoleBaseInfo.gold - s : 0);
this.btnLabel.node.color = cc.color(0, 0, 0, 255);
}
}
};
e.prototype.onNextPage = function() {
var t = this;
if (this.appearId > 0) {
var e = "", o = m.LayerMgr.topLayer;
if (0 == this.type) {
d.RoleBaseInfo.appearId = this.appearId;
e = "ShowTalentUI";
} else {
f.ChangeBirthModel.nAppearId = this.appearId;
e = f.ChangeBirthModel.checkJumpTo(2, 1);
o = m.LayerMgr.popUpLayer;
}
l.default.prefabs.load("Login/" + e, cc.Prefab, function(e, i) {
var s = cc.instantiate(i);
r.PopUpMgr.removePopUp(t.node);
r.PopUpMgr.addPopUp(s, o, 0);
});
}
};
e.prototype.onBackBtn = function() {
var t = this, e = "SelectIdUI", o = m.LayerMgr.topLayer;
if (0 == this.type) e = "SelectSexUI"; else {
if (0 == f.ChangeBirthModel.nBirthIdId) {
v.MessageCenter.dispatch(y.EvName.QUIT_CHANGE_BIRTH);
r.PopUpMgr.removePopUp(this.node);
return;
}
o = m.LayerMgr.popUpLayer;
f.ChangeBirthModel.nBirthIdId = 0;
}
l.default.prefabs.load("Login/" + e, cc.Prefab, function(e, i) {
var s = cc.instantiate(i);
r.PopUpMgr.removePopUp(t.node);
r.PopUpMgr.addPopUp(s, o, 0);
});
};
e.prototype.tipClickBtn = function() {
m.LayerMgr.popUpLayer = m.LayerMgr.popUpLayer1 = this.node.parent;
g.default.show(c.getText("312"));
};
n([ C(cc.Node) ], e.prototype, "imageNode", void 0);
n([ C(cc.Label) ], e.prototype, "goldText", void 0);
n([ C(cc.Label) ], e.prototype, "btnLabel", void 0);
n([ C(cc.Node) ], e.prototype, "toggleContainer", void 0);
n([ C(cc.Node) ], e.prototype, "itemTemplate", void 0);
return n([ b ], e);
}(u.UIComponent);
o.SelectAppearanceUI = _;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/mgrs/LayerMgr": void 0,
"../../../../scripts/models/ChangeBirthModel": void 0,
"../../../../scripts/models/TalkDataModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../../scripts/utils/MadUtils": void 0
} ],