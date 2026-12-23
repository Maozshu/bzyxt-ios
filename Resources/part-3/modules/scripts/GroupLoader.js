GroupLoader: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "39481ub+eNPzZRoPrBwOe/v", "GroupLoader");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.GroupLoader = void 0;
var i = function() {
function t() {
this.working = !1;
this.arr = null;
this.prgCb = null;
this.compCb = null;
this.index = 0;
this.total = 0;
this.numThreads = 10;
this.numWorking = 0;
this.loadedAssets = [];
}
t.prototype.load = function(t, e, o) {
var i = this;
this.arr = t;
this.prgCb = e;
this.compCb = o;
this.prgCb = e;
this.index = 0;
this.total = t.length;
for (var n = [], r = 0; r < t.length; ++r) n.push(this.loadItem(t[r]));
Promise.all(n).then(function() {
o(i.loadedAssets);
});
};
t.prototype.loadItem = function(t) {
var e = this, o = t.bundle, i = t.type ? t.type : cc.Asset;
return new Promise(function(n) {
o.load(t.path, i, function(o, i) {
if (o) {
cc.log(t.path + " failed to load");
cc.log(o);
} else {
i.addRef();
e.loadedAssets.push(i);
}
++e.index;
e.prgCb && e.prgCb(e.index, e.total, i);
n();
});
});
};
return t;
}();
o.GroupLoader = i;
cc._RF.pop();
}, {} ],