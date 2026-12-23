Butler: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "c4a48Zz9gdILpc0slQ04h8P", "Butler");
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
o.Butler = void 0;
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/mgrs/LayerMgr"), p = t("../../../scripts/core/ui/mgrs/PopUpMgr"), l = t("../../mgrs3/DelegateMgr"), h = t("../../model3/DelegateModel"), u = t("../../../scripts/mgrs/GSceneMgr"), d = t("../../../scripts/models/ColorVerModel"), g = t("./ButlerAvatar"), m = cc._decorator, f = m.ccclass, y = (m.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e._speed = 0;
e.butlerState = l.ButlerState.IDLE;
e.scale = 0;
e.actionTime = 0;
e.dialogJS = null;
e.dialogueLoaded = !1;
return e;
}
Object.defineProperty(e.prototype, "helperId", {
get: function() {
return h.DelegateModel.helperId;
},
enumerable: !1,
configurable: !0
});
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this._speed = a.getConstByID(426);
};
e.prototype.reuse = function() {
this.node.active = !h.DelegateModel.isCurButlerFollowing();
this.setScale();
};
e.prototype.unuse = function() {};
e.prototype.setPlayer = function() {
var t = this, e = cc.assetManager.getBundle("delegateBundle");
this.initBubbleStr();
if (!this.dialogueLoaded) {
this.dialogueLoaded = !0;
e.load("prefabs/delegateDialogueUI", cc.Prefab, function(e, o) {
if (!e) {
var i = cc.instantiate(o);
i.setPosition(cc.v3(0, 125));
t.node && t.node.addChild(i);
t.dialogJS = i.addComponent("delegateDialogPlotUI");
}
});
}
var o, i = h.DelegateModel.helperId;
o = d.ColorVerModel.colorState ? "uiSpine/blackRes/helper_" + i : "uiSpine/colorRes/helper_" + i;
var s = this.startState();
if (this.armatureNode) {
this.addSpineAction(this.armatureNode, "resource/" + o, 1, s, null, e);
this.setScale();
this.armatureNode.setScale(cc.v3(this.scale, this.scale, 1));
}
};
e.prototype.initBubbleStr = function() {
if (l.DelegateMgr.butlerState == l.ButlerState.REWARD) l.DelegateMgr.strLabel = r.getText(l.DelegateMgr.isBackPot ? "6000366" : "6000367"); else if (l.DelegateMgr.isBackPot) l.DelegateMgr.updateWorkData(); else {
Math.floor(l.DelegateMgr.getMapIdx()) <= l.DelegateMgr.pathArr[1] - 1 ? 5 == l.DelegateMgr.curTaskType ? l.DelegateMgr.strLabel = r.getText(6016250) : l.DelegateMgr.strLabel = r.getText("6000364").replace(/\[1\]/, r.getText(this.checkText(l.DelegateMgr.curTaskType))) : 5 == l.DelegateMgr.curTaskType ? l.DelegateMgr.strLabel = r.getText(6016251) : l.DelegateMgr.strLabel = r.getText("6000365").replace(/\[1\]/, r.getText(this.checkText(l.DelegateMgr.curTaskType)));
l.DelegateMgr.isBack && (l.DelegateMgr.strLabel = r.getText("6000367"));
}
};
e.prototype.checkText = function(t) {
return 1 == t ? "6000326" : 2 == t ? "6000328" : 3 == t ? "6000327" : 4 == t ? "6000325" : "6000358";
};
e.prototype.start = function() {
this.animation = this.startState();
t.prototype.start.call(this);
};
e.prototype.startState = function() {
if (l.DelegateMgr.isBackPot) return "stand";
if (l.DelegateMgr.butlerState == l.ButlerState.MOVE || l.DelegateMgr.butlerState == l.ButlerState.BACK || l.DelegateMgr.butlerState == l.ButlerState.REWARD) return "move";
if (l.DelegateMgr.butlerState == l.ButlerState.WORK) return "work";
if (l.DelegateMgr.butlerState == l.ButlerState.FINISH) return "finish";
this.actionTime = 0;
return "stand";
};
e.prototype.changeButlerColor = function() {
this.setPlayer();
};
e.prototype.onClickButler = function() {
var t = u.GSceneMgr.getCurSceneID();
if (1e3 != t && 5e3 != t && 1008 != t) {
var e = cc.assetManager.getBundle("delegateBundle");
if (l.DelegateMgr.butlerState == l.ButlerState.IDLE) {
this.butlerState != l.ButlerState.IDLE && this.butlerState != l.ButlerState.ACT && this.changeState("stand");
e.load("prefabs/dialogueUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
p.PopUpMgr.addPopUp(o, c.LayerMgr.popUpLayer);
o.addComponent("delegateDialogueUI").setData();
});
} else if (l.DelegateMgr.butlerState == l.ButlerState.REWARD) {
this.butlerState != l.ButlerState.REWARD && this.butlerState != l.ButlerState.ACT && this.changeState("end");
e.load("prefabs/delegateCompleteUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
p.PopUpMgr.addPopUp(o, c.LayerMgr.popUpLayer, 2, !0);
o.addComponent("delegateCompleteUI");
});
} else e.load("prefabs/butlerProgressUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
p.PopUpMgr.addPopUp(o, c.LayerMgr.popUpLayer, 2, !0);
o.addComponent("butlerProgressUI");
});
}
};
e.prototype.playAction = function() {
this.changeState("act");
};
e.prototype.changeState = function(t, e, o) {
var i = this;
void 0 === e && (e = 0);
if (!this.skeleton) return !1;
switch (t) {
case "stand":
this.butlerState = l.ButlerState.IDLE;
l.DelegateMgr.butlerState = l.ButlerState.IDLE;
this.skeleton.setAnimation(0, this.findRandomAnim("stand"), !0);
this.actionTime = 0;
break;

case "move":
this.butlerState = l.ButlerState.MOVE;
l.DelegateMgr.butlerState = l.ButlerState.MOVE;
this.skeleton.setAnimation(0, this.findRandomAnim("move"), !0);
break;

case "act":
this.butlerState = l.ButlerState.ACT;
this.skeleton.setAnimation(0, this.findRandomAnim("act"), !1);
this.skeleton.setCompleteListener(function() {
i.butlerState == l.ButlerState.ACT && i.changeState("stand");
});
break;

case "work":
this.butlerState = l.ButlerState.WORK;
this.skeleton.setAnimation(0, this.findRandomAnim("work"), !0);
break;

case "finish":
this.butlerState = l.ButlerState.FINISH;
this.skeleton.setAnimation(0, this.findRandomAnim("finish"), !0);
break;

case "end":
this.butlerState = l.ButlerState.REWARD;
this.skeleton.setAnimation(0, this.findRandomAnim("stand"), !0);
}
this.unscheduleAllCallbacks();
o && this.scheduleOnce(function() {
o();
}, e);
return !0;
};
e.prototype.update = function(e) {
t.prototype.update.call(this, e);
if (this.butlerState == l.ButlerState.IDLE || this.butlerState == l.ButlerState.REWARD) {
this.actionTime += e;
if (this.actionTime >= 10) {
this.actionTime = 0;
this.playAction();
}
}
};
return n([ f ], e);
}(g.ButlerAvatar));
o.Butler = y;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/mgrs/GSceneMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/models/ColorVerModel": void 0,
"../../mgrs3/DelegateMgr": "DelegateMgr",
"../../model3/DelegateModel": "DelegateModel",
"./ButlerAvatar": "ButlerAvatar"
} ],