BFSHelper: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "dabdeuO+whLbqmsxIh/zLUt", "BFSHelper");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.BFSHelper = o.BFSHelpers = void 0;
var i = t("../../gameconfigs/CFMgr"), n = t("../../models/vos/RoleBaseInfo"), r = function() {
function t() {
this._path = [];
this.visit = {};
this.startId = null;
}
t.prototype.SearchPath = function(e, o) {
var r = t.searchPath(e, o);
cc.log(r);
this._path = [];
if (e == o) return !1;
var a = [];
this.visit = {};
this.startId = e;
a.push(e);
for (var s = n.RoleBaseInfo.finishTaskObj; a.length > 0; ) {
var l = a.shift();
if ("1000" != l || s.hasOwnProperty("L1000")) {
var c = i.getItem(l, "map_path");
if (!c) return !1;
for (var p = 0; p < c.length; p++) {
var h = c[p].split(",");
if (h[0] == o) {
this.visit[h[0]] = l;
this.checkPath(h[0]);
return !0;
}
if (!this.visit[h[0]]) {
a.push(h[0]);
this.visit[h[0]] = l;
}
}
}
}
return !1;
};
t.searchPath = function(t, e) {
for (var o = [], n = {}, r = [ t ]; r.length > 0; ) {
var a = r.shift(), s = i.getItem(a, "map_path");
if (!s) break;
for (var l = 0; l < s.length; l++) {
var c = s[l].split(",");
if (c[0] == e) {
n[c[0]] = a;
a = c[0];
r.length = 0;
for (;a != t; ) {
o.unshift(a);
a = n[a];
}
break;
}
if (!n[c[0]]) {
r.push(c[0]);
n[c[0]] = a;
}
}
}
return o;
};
t.prototype.checkPath = function(t) {
for (;t != this.startId; ) {
this._path.unshift(t);
t = this.visit[t];
}
cc.log(this._path);
};
t.prototype.delegatePath = function() {};
Object.defineProperty(t.prototype, "path", {
get: function() {
return this._path;
},
enumerable: !1,
configurable: !0
});
return t;
}();
o.BFSHelpers = r;
o.BFSHelper = new r();
cc._RF.pop();
}, {
"../../gameconfigs/CFMgr": "CFMgr",
"../../models/vos/RoleBaseInfo": "RoleBaseInfo"
} ],