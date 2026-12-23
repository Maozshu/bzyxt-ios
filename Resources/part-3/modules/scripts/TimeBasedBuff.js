TimeBasedBuff: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "ca0c1cClzZLxptPOF7WiXcl", "TimeBasedBuff");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.TimeBasedBuff = void 0;
var i = function() {
function t() {
this._markedForDeletion = !1;
this.unlimited = !1;
this.startTimestamp = 0;
this.duration = 0;
this._id = 0;
this._markedForDeletion = !1;
this.unlimited = !1;
this.startTimestamp = 0;
this.duration = 0;
this._id = 0;
}
Object.defineProperty(t.prototype, "markedForDeletion", {
get: function() {
return this._markedForDeletion;
},
set: function(t) {
this._markedForDeletion = t;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(t.prototype, "id", {
get: function() {
return this._id;
},
set: function(t) {
this._id = t;
},
enumerable: !1,
configurable: !0
});
t.prototype.update = function() {
if (!this._markedForDeletion) {
var t = Date.now() - this.startTimestamp;
!this.unlimited && t >= this.duration && (this.markedForDeletion = !0);
}
};
t.prototype.apply = function() {};
t.prototype.dispose = function() {};
return t;
}();
o.TimeBasedBuff = i;
cc._RF.pop();
}, {} ],