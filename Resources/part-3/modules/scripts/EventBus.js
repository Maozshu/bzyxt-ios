EventBus: [ function(t, e) {
"use strict";
cc._RF.push(e, "9b005pbENpLOq9iz34a9jgL", "EventBus");
var o = t("./ArrayUtils"), i = function() {
function t() {
this.dic = {};
}
var e = t.prototype;
e.addListener = function(t, e) {
this.dic.hasOwnProperty(t) || (this.dic[t] = []);
this.dic[t].push(e);
};
e.removeListener = function(t) {
for (var e in this.dic) for (var i = this.dic[e], n = i.length - 1; n >= 0; --n) if (i[n] == t) {
o.fastRemoveAt(n, i);
break;
}
};
e.dispatch = function(t, e) {
if (this.dic.hasOwnProperty(t)) for (var o = this.dic[t], i = o.length - 1; i >= 0; --i) (0, 
o[i])({
name: t,
data: e
});
};
return t;
}();
e.exports = i;
cc._RF.pop();
}, {
"./ArrayUtils": "ArrayUtils"
} ],