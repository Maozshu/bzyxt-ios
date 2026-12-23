TimeMgr: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "681e0+kNIJF9JskxNxlL/T5", "TimeMgr");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.TimeMgr = void 0;
var i = function() {
function t() {
this.startTime = 0;
this.sserverT = 0;
this.date = new Date();
this._dateST = 0;
}
Object.defineProperty(t.prototype, "serverDate", {
get: function() {
var t = this._dateST > 0 ? this._dateST : 0 != this.sserverT ? this.sserverT : new Date().getTime();
return this.transTStamp2Date(t);
},
set: function(t) {
t && t.length > 0 && (this._dateST = new Date(t).getTime());
},
enumerable: !1,
configurable: !0
});
t.prototype.getSTimestamp = function() {
return 0 == this.sserverT || 0 == this.startTime ? Date.now() : this.sserverT + Date.now() - this.startTime;
};
t.prototype.getGameTime = function() {
return Math.floor(.001 * (Date.now() - this.startTime));
};
t.prototype.getDateObj = function() {
this.date.setTime(this.getSTimestamp());
return this.date;
};
t.prototype.getSTByDate = function() {
return this._dateST ? this._dateST + Date.now() - this.startTime : this.getSTimestamp();
};
t.prototype.getDate = function() {
var t = this.getSTByDate();
return new Date(t).getDate();
};
t.prototype.transDate2TStamp = function(t) {
return new Date(t).getTime();
};
t.prototype.transTStamp2Date = function(t) {
this.date.setTime(t);
var e = this.date.getFullYear(), o = this.date.getMonth() + 1, i = this.date.getDate(), n = this.date.getHours(), r = this.date.getMinutes(), a = this.date.getSeconds();
return e + "-" + (o > 9 ? "" : "0") + o + "-" + (i > 9 ? "" : "0") + i + " " + (n > 9 ? "" : "0") + n + ":" + (r > 9 ? "" : "0") + r + ":" + (a > 9 ? "" : "0") + a;
};
t.prototype.transTStamp3Date = function(t) {
this.date.setTime(t);
var e = this.date.getFullYear(), o = this.date.getMonth() + 1, i = this.date.getDate(), n = this.date.getHours(), r = this.date.getMinutes();
return e + "-" + (o > 9 ? "" : "0") + o + "-" + (i > 9 ? "" : "0") + i + " " + (n > 9 ? "" : "0") + n + ":" + (r > 9 ? "" : "0") + r;
};
return t;
}();
o.TimeMgr = new i();
cc._RF.pop();
}, {} ],