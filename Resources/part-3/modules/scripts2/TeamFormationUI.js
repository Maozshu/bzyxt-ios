TeamFormationUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "aff59V3XuRNtJh0ghAldrNX", "TeamFormationUI");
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
o.TeamFormationUI = void 0;
var r = t("../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../scripts/models/CopyTeamModel"), l = t("../../../scripts/gui/uicomponents/Alert"), p = t("../../../scripts/gameconfigs/LangMgr"), h = t("../../../scripts/models/UserModel"), d = cc._decorator, u = d.ccclass, g = d.property, f = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.titleLabel = null;
e.bossSprite = null;
e.postSpr = [];
e.bgSprite = null;
e.playerMap = {};
e.startPox = [];
e.curCount = 0;
e.selectSoltAy = [];
e.selectNodeArray = [];
e.mapNode = {};
e.oldSoltAy = [];
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
};
e.prototype.start = function() {
for (var t = 0; t < this.postSpr.length; t++) this.startPox.push(cc.v3(this.postSpr[t].position.x, this.postSpr[t].position.y));
for (var e = c.CopyTeamModel.teamMembersMap, o = c.CopyTeamModel.getTeamSlotList(), i = 0, s = 0; s < o.length; s++) {
var n = o[s];
if (e.hasOwnProperty(n.RoleId)) {
var r = h.UserModel.getTeamFormationAvatar(!0), a = r.getComponent("TeamPeople"), l = e[n.RoleId];
a.refreshLook(c.CopyTeamModel.getRoleMembersData(l.MemberExtendData, l.RoleName, l.RoleId), !0, "stand_F", this);
a.setSloltID(n.RoleSlot);
this.postSpr[n.RoleSlot].addChild(r);
this.postSpr[n.RoleSlot].setSiblingIndex(this.startPox[n.RoleSlot].y);
this.playerMap[n.RoleSlot] = r;
this.selectSoltAy.push(r);
this.oldSoltAy.push(r);
this.selectNodeArray.push(this.postSpr[n.RoleSlot]);
this.mapNode[n.RoleSlot] = this.postSpr[n.RoleSlot];
this.onSetTouchCallBack(n.RoleSlot, i);
i++;
}
}
this.setSortNodeOrder();
};
e.prototype.saveNewSoltData = function() {
for (var t = [], e = 0; e < this.selectSoltAy.length; e++) {
var o = this.selectSoltAy[e].getComponent("TeamPeople"), i = {
RoleId: o.getRoleId(),
RoleSlot: o.getSlotId()
};
t.push(i);
}
return t;
};
e.prototype.closeCallBack = function() {
for (var t = !1, e = 0; e < this.oldSoltAy.length; e++) {
var o = this.oldSoltAy[e].getComponent("TeamPeople"), i = o.getRoleId(), s = o.getSlotId();
if (c.CopyTeamModel.judgeSlotPox(i) != s) {
t = !0;
break;
}
}
if (t) {
var n = this;
l.default.show(p.getText(4233), [ {
flag: 0,
name: p.getText("332")
}, {
flag: 1,
name: p.getText("333")
} ], function(t) {
0 == t && c.CopyTeamModel.reqSetSlotTeam(n.saveNewSoltData());
r.PopUpMgr.removePopUp(n.node);
}.bind(this), "", !1);
} else r.PopUpMgr.removePopUp(this.node);
};
e.prototype.onSetTouchCallBack = function(t, e) {
var o = this, i = this.postSpr[t];
if (0 == e) {
i.on(cc.Node.EventType.TOUCH_START, function(t) {
t.stopPropagation();
}, this);
i.on(cc.Node.EventType.TOUCH_MOVE, function(t) {
o.onTouchEventFunc(t, cc.Node.EventType.TOUCH_MOVE, i);
}, this);
i.on(cc.Node.EventType.TOUCH_END, function(t) {
o.onTouchEventFunc(t, cc.Node.EventType.TOUCH_END, i);
}, this);
i.on(cc.Node.EventType.TOUCH_CANCEL, function(t) {
o.onTouchEventFunc(t, cc.Node.EventType.TOUCH_END, i);
}, this);
} else if (1 == e) {
i.on(cc.Node.EventType.TOUCH_START, function(t) {
t.stopPropagation();
}, this);
i.on(cc.Node.EventType.TOUCH_MOVE, function(t) {
o.onTouchEventFunc1(t, cc.Node.EventType.TOUCH_MOVE, i);
}, this);
i.on(cc.Node.EventType.TOUCH_END, function(t) {
o.onTouchEventFunc1(t, cc.Node.EventType.TOUCH_END, i);
}, this);
i.on(cc.Node.EventType.TOUCH_CANCEL, function(t) {
o.onTouchEventFunc1(t, cc.Node.EventType.TOUCH_END, i);
}, this);
} else if (2 == e) {
i.on(cc.Node.EventType.TOUCH_START, function(t) {
t.stopPropagation();
}, this);
i.on(cc.Node.EventType.TOUCH_MOVE, function(t) {
o.onTouchEventFunc2(t, cc.Node.EventType.TOUCH_MOVE, i);
}, this);
i.on(cc.Node.EventType.TOUCH_END, function(t) {
o.onTouchEventFunc2(t, cc.Node.EventType.TOUCH_END, i);
}, this);
i.on(cc.Node.EventType.TOUCH_CANCEL, function(t) {
o.onTouchEventFunc2(t, cc.Node.EventType.TOUCH_END, i);
}, this);
} else if (3 == e) {
i.on(cc.Node.EventType.TOUCH_START, function(t) {
t.stopPropagation();
}, this);
i.on(cc.Node.EventType.TOUCH_MOVE, function(t) {
o.onTouchEventFunc3(t, cc.Node.EventType.TOUCH_MOVE, i);
}, this);
i.on(cc.Node.EventType.TOUCH_END, function(t) {
o.onTouchEventFunc3(t, cc.Node.EventType.TOUCH_END, i);
}, this);
i.on(cc.Node.EventType.TOUCH_CANCEL, function(t) {
o.onTouchEventFunc3(t, cc.Node.EventType.TOUCH_END, i);
}, this);
}
};
e.prototype.checkIsPlace = function(t, e) {
for (var o = {
isChange: !1,
nodeRole: null,
posNode: null,
changeIdx: 0
}, i = 0; i < this.selectSoltAy.length; i++) {
var s = this.selectSoltAy[i].getComponent("TeamPeople"), n = s.getRoleId(), r = s.getSlotId();
if (e != n && t == r) {
o.isChange = !0;
o.nodeRole = this.selectSoltAy[i];
o.posNode = this.selectNodeArray[i];
o.changeIdx = i;
break;
}
}
return o;
};
e.prototype.setSortNodeOrder = function() {
for (var t = [ 29, 30, 31, 32 ], e = [], o = 0; o < this.selectNodeArray.length; o++) {
var i = this.selectNodeArray[o].y;
e.push({
y: i,
index: o
});
}
e.sort(function(t, e) {
return e.y - t.y;
});
for (var s = 0; s < e.length; s++) this.selectNodeArray[e[s].index].setSiblingIndex(t[s]);
};
e.prototype.onTouchEventFunc = function(t, e, o) {
var i = this.selectSoltAy[0].getComponent("TeamPeople"), s = i.getSlotId();
if (e == cc.Node.EventType.TOUCH_MOVE) {
var n = t.getLocation();
o.setPosition(cc.v3(n.x, n.y - 32.5));
} else if (e == cc.Node.EventType.TOUCH_END) {
var r = t.getLocation(), a = this.checkPox(r), c = this.checkIsPlace(a, i.getRoleId());
if (a >= 0) if (c.isChange) {
i.setSloltID(a);
c.nodeRole.getComponent("TeamPeople").setSloltID(s);
o.setPosition(cc.v3(this.startPox[a].x, this.startPox[a].y));
c.posNode.setPosition(cc.v3(this.startPox[s].x, this.startPox[s].y));
} else {
i.setSloltID(a);
o.setPosition(cc.v3(this.startPox[a].x, this.startPox[a].y));
} else o.setPosition(cc.v3(this.startPox[s].x, this.startPox[s].y));
this.setSortNodeOrder();
}
};
e.prototype.onTouchEventFunc1 = function(t, e, o) {
var i = this.selectSoltAy[1].getComponent("TeamPeople"), s = i.getSlotId();
if (e == cc.Node.EventType.TOUCH_MOVE) {
var n = t.getLocation();
o.setPosition(cc.v3(n.x, n.y - 32.5));
} else if (e == cc.Node.EventType.TOUCH_END) {
var r = t.getLocation(), a = this.checkPox(r), c = this.checkIsPlace(a, i.getRoleId());
if (a >= 0) if (c.isChange) {
i.setSloltID(a);
c.nodeRole.getComponent("TeamPeople").setSloltID(s);
o.setPosition(cc.v3(this.startPox[a].x, this.startPox[a].y));
c.posNode.setPosition(cc.v3(this.startPox[s].x, this.startPox[s].y));
} else {
i.setSloltID(a);
o.setPosition(cc.v3(this.startPox[a].x, this.startPox[a].y));
} else o.setPosition(cc.v3(this.startPox[s].x, this.startPox[s].y));
this.setSortNodeOrder();
}
};
e.prototype.onTouchEventFunc2 = function(t, e, o) {
var i = this.selectSoltAy[2].getComponent("TeamPeople"), s = i.getSlotId();
if (e == cc.Node.EventType.TOUCH_MOVE) {
var n = t.getLocation();
cc.log("----------ss " + n.x + "----------y" + n.y);
o.setPosition(cc.v3(n.x, n.y - 32.5));
} else if (e == cc.Node.EventType.TOUCH_END) {
var r = t.getLocation(), a = this.checkPox(r);
cc.log("----------ddd " + r.x + "----------yddd " + r.y + "indx = " + a + " tag =" + s);
var c = this.checkIsPlace(a, i.getRoleId());
if (a >= 0) if (c.isChange) {
i.setSloltID(a);
c.nodeRole.getComponent("TeamPeople").setSloltID(s);
o.setPosition(cc.v3(this.startPox[a].x, this.startPox[a].y));
c.posNode.setPosition(cc.v3(this.startPox[s].x, this.startPox[s].y));
} else {
i.setSloltID(a);
o.setPosition(cc.v3(this.startPox[a].x, this.startPox[a].y));
} else o.setPosition(cc.v3(this.startPox[s].x, this.startPox[s].y));
this.setSortNodeOrder();
}
};
e.prototype.onTouchEventFunc3 = function(t, e, o) {
var i = this.selectSoltAy[3].getComponent("TeamPeople"), s = i.getSlotId();
if (e == cc.Node.EventType.TOUCH_MOVE) {
var n = t.getLocation();
o.setPosition(cc.v3(n.x, n.y - 32.5));
} else if (e == cc.Node.EventType.TOUCH_END) {
var r = t.getLocation(), a = this.checkPox(r), c = this.checkIsPlace(a, i.getRoleId());
if (a >= 0) if (c.isChange) {
i.setSloltID(a);
c.nodeRole.getComponent("TeamPeople").setSloltID(s);
o.setPosition(cc.v3(this.startPox[a].x, this.startPox[a].y));
c.posNode.setPosition(cc.v3(this.startPox[s].x, this.startPox[s].y));
} else {
i.setSloltID(a);
o.setPosition(cc.v3(this.startPox[a].x, this.startPox[a].y));
} else o.setPosition(cc.v3(this.startPox[s].x, this.startPox[s].y));
this.setSortNodeOrder();
}
};
e.prototype.checkPox = function(t) {
for (var e = -1, o = 0; o < this.startPox.length; o++) {
var i = cc.rect(this.startPox[o].x - 57, this.startPox[o].y - 32.5, 114, 65);
if (i.x <= t.x && i.y <= t.y && t.x < i.x + i.width && t.y < i.y + i.height) {
e = o;
break;
}
}
return e;
};
n([ g(cc.Label) ], e.prototype, "titleLabel", void 0);
n([ g(cc.Node) ], e.prototype, "bossSprite", void 0);
n([ g(cc.Node) ], e.prototype, "postSpr", void 0);
n([ g(cc.Node) ], e.prototype, "bgSprite", void 0);
return n([ u ], e);
}(a.UIComponent);
o.TeamFormationUI = f;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/CopyTeamModel": void 0,
"../../../scripts/models/UserModel": void 0
} ],