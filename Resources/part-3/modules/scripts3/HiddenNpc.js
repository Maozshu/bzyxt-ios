HiddenNpc: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "0a087BVwX1Nd4wxgVTIvJSC", "HiddenNpc");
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
o.HiddenNpc = void 0;
var r = t("../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../scripts/gamescenes/objects/Npc"), c = t("../../../scripts/gui/uicomponents/Alert"), p = t("../../../scripts/gameconfigs/LangMgr"), l = t("../../../scripts/gameconfigs/CFMgr"), h = t("../../../scripts/mgrs/SoundMgr"), u = t("../../../scripts/mgrs/StoryDialogMgr"), d = t("../../model3/RogueModel"), g = t("../../utils3/RogueUtil"), m = cc._decorator.ccclass, f = function(t) {
s(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.getTargetID = function() {
if (d.RogueModel.hpId > 0) return d.RogueModel.hpId;
var t = d.RogueModel.mapData2, e = 0;
for (var o in t) for (var i in t[o][0]) {
e = parseInt(i);
break;
}
return e;
};
e.prototype.reaction = function() {
var t = this;
g.RogueUtil.isHidePastAll() ? c.default.show(p.getText(6004388)) : c.default.show(p.getText(6004386), [ {
flag: 0,
name: p.getText("332")
}, {
flag: 1,
name: p.getText("682")
} ], function(e) {
if (0 == e) {
var o = l.getItem(d.RogueModel.hId, "rogue_hidden"), i = {
str: p.getText(o.text[1]),
callBack: function() {
d.RogueModel.chooseMap(t.getTargetID(), 1);
}
};
u.default.KillDialogUI(i);
h.SoundMgr.playEffect("fall");
r.PopUpMgr.removePopUp(t.node);
}
});
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
d.RogueModel.hiddenNpc = null;
};
return n([ m ], e);
}(a.Npc);
o.HiddenNpc = f;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gamescenes/objects/Npc": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/mgrs/SoundMgr": void 0,
"../../../scripts/mgrs/StoryDialogMgr": void 0,
"../../model3/RogueModel": "RogueModel",
"../../utils3/RogueUtil": "RogueUtil"
} ],