ChatBattle1: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "d2c00C4T0FDn6fLrtIVfoaS", "ChatBattle1");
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
o.ChatBattle1 = void 0;
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../scripts/gui/uicomponents/UIComponent"), l = t("../../../scripts/models/MultiPlayerModel"), p = t("../../../scripts/gui/uicomponents/Alert"), h = cc._decorator.ccclass, d = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "chats/ChatBattle1";
e.ButtonQues = null;
e.BtnNode_ButtonLeft = null;
e.BtnNode_ButtonRight = null;
e.Button1 = null;
e.Button2 = null;
e.BtnNode_ButtonLeft_Background_Label = null;
e.BtnNode_MaxButton_Background_Label = null;
e.BtnNode_ButtonRight_Background_Label = null;
e.curPower = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.ButtonQues = this.getPathByNode("ButtonQues");
this.BtnNode_ButtonLeft = this.getPathByNode("BtnNode/ButtonLeft");
this.BtnNode_ButtonRight = this.getPathByNode("BtnNode/ButtonRight");
this.Button1 = this.getPathByNode("Button1");
this.Button2 = this.getPathByNode("Button2");
this.BtnNode_ButtonLeft_Background_Label = this.getPathByNode("BtnNode/ButtonLeft/Background/Label");
this.BtnNode_MaxButton_Background_Label = this.getPathByNode("BtnNode/MaxButton/Background/Label");
this.BtnNode_ButtonRight_Background_Label = this.getPathByNode("BtnNode/ButtonRight/Background/Label");
this.addButtonListen(this.ButtonQues, this, this.onTipCallEvent);
this.addButtonListen(this.BtnNode_ButtonLeft, this, this.onLeftCallEvent);
this.addButtonListen(this.BtnNode_ButtonRight, this, this.onRightCallEvent);
this.addButtonListen(this.Button1, this, this.onCancleTipCallEvent);
this.addButtonListen(this.Button2, this, this.onOkTipCallEvent);
this.curPower = l.MultiPlayerModel.fightValue;
this.showPowerUI(this.curPower);
};
e.prototype.onTipCallEvent = function() {
p.default.show(r.getText(3878));
};
e.prototype.onLeftCallEvent = function() {
this.curPower--;
this.curPower <= 1 && (this.curPower = 1);
this.showPowerUI(this.curPower);
};
e.prototype.onRightCallEvent = function() {
this.curPower++;
this.curPower >= 10 && (this.curPower = 10);
this.showPowerUI(this.curPower);
};
e.prototype.onCancleTipCallEvent = function() {
a.PopUpMgr.removePopUp(this.node);
};
e.prototype.onOkTipCallEvent = function() {
l.MultiPlayerModel.reqFightPower(this.curPower);
a.PopUpMgr.removePopUp(this.node);
};
e.prototype.showPowerUI = function(t) {
var e, o = 3839 + t;
e = 10 == t ? [ r.getText(o - 1), r.getText(o), "" ] : 1 == t ? [ "", r.getText(o), r.getText(o + 1) ] : [ r.getText(o - 1), r.getText(o), r.getText(o + 1) ];
this.BtnNode_ButtonLeft_Background_Label.getComponent(cc.Label).string = e[0];
this.BtnNode_MaxButton_Background_Label.getComponent(cc.Label).string = e[1];
this.BtnNode_ButtonRight_Background_Label.getComponent(cc.Label).string = e[2];
};
return n([ h ], e);
}(c.UIComponent);
o.ChatBattle1 = d;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/MultiPlayerModel": void 0
} ],