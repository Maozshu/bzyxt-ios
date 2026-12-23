SchoolSingle: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "6be9fISELJNnbe8jQxw26dg", "SchoolSingle");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.SchoolSingle = void 0;
var i = t("../../net/Net"), n = t("../SchoolModel"), r = function() {
function t() {
this.name = "school";
this.netState = 0;
this.curSocketState = 0;
this.name = "school";
this.netState = 0;
this.curSocketState = 0;
}
t.prototype.connectWork = function() {
if (i.Net.isInit) {
this.netState = 1;
n.SchoolModel.reqInfoSchoolArena();
} else i.Net.connectWebSocket();
};
t.prototype.reconnectWork = function() {};
t.prototype.successConnect = function() {
if (0 == this.netState) {
this.netState = 1;
n.SchoolModel.reqInfoSchoolArena();
} else this.reconnectWork();
};
t.prototype.closeConnect = function() {
this.netState = 0;
this.curSocketState = 0;
i.Net.handCloseNetWork();
};
t.prototype.getName = function() {
return this.name;
};
t.prototype.setSceneId = function() {};
t.prototype.setConnectState = function() {};
return t;
}();
o.SchoolSingle = new r();
cc._RF.pop();
}, {
"../../net/Net": "Net",
"../SchoolModel": "SchoolModel"
} ],