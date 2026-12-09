// ITERATION 0 - the messy starting code (intentionally bad)
// It works, but it's full of code smells. See the README for the list.

var p = [];
var c = [];
var w = [];
var d = "";

// add a product
function addP(n, pr, cat, st, br, col, sz, desc) {
  var o = {};
  o.n = n;
  o.pr = pr;
  o.cat = cat;
  o.st = st;
  o.br = br;
  o.col = col;
  o.sz = sz;
  o.desc = desc;
  p.push(o);
}

function showP() {
  console.log("--- Products ---");
  for (var i = 0; i < p.length; i++) {
    var s = p[i].n + " (" + p[i].cat;
    if (p[i].br != undefined) {
      s = s + ", " + p[i].br;
    }
    if (p[i].col != undefined) {
      s = s + ", " + p[i].col;
    }
    if (p[i].sz != undefined) {
      s = s + ", size " + p[i].sz;
    }
    s = s + ") - " + p[i].pr.toFixed(2) + " - stock " + p[i].st;
    console.log(s);
  }
}

// add to cart
function doStuff(n, q) {
  var x = null;
  for (var i = 0; i < p.length; i++) {
    if (p[i].n == n) {
      x = p[i];
    }
  }
  if (x == null) {
    console.log("Error: product " + n + " not found");
    return;
  }
  for (var j = 0; j < c.length; j++) {
    if (c[j].n == n) {
      if (c[j].q + q > x.st) {
        console.log("Error: not enough stock for " + n + " (stock " + x.st + ")");
        return;
      }
      c[j].q = c[j].q + q;
      return;
    }
  }
  if (q > x.st) {
    console.log("Error: not enough stock for " + n + " (stock " + x.st + ")");
    return;
  }
  c.push({ n: n, q: q });
}

function rem(n) {
  var c2 = [];
  for (var i = 0; i < c.length; i++) {
    if (c[i].n != n) {
      c2.push(c[i]);
    }
  }
  c = c2;
}

function setD(code) {
  if (code == "SAVE10" || code == "FIXED5" || code == "BULK15" || code == "") {
    d = code;
  } else {
    console.log("Error: invalid discount code " + code);
  }
}

// total
function tot() {
  var t = 0;
  for (var i = 0; i < c.length; i++) {
    for (var j = 0; j < p.length; j++) {
      if (p[j].n == c[i].n) {
        t = t + p[j].pr * c[i].q;
      }
    }
  }
  var dis = 0;
  if (d == "SAVE10") {
    dis = t * 0.1;
  } else if (d == "FIXED5") {
    if (t > 5) {
      dis = 5;
    } else {
      dis = t;
    }
  } else if (d == "BULK15") {
    var cnt = 0;
    for (var k = 0; k < c.length; k++) {
      cnt = cnt + c[k].q;
    }
    if (cnt >= 5) {
      dis = t * 0.15;
    }
  }
  t = t - dis;
  if (t > 0 && t < 50) {
    t = t + 7;
  }
  return Math.round(t * 100) / 100;
}

// print the cart (copy of tot() because we need the details)
function printC() {
  console.log("--- Cart ---");
  if (c.length == 0) {
    console.log("(empty)");
  }
  var t = 0;
  for (var i = 0; i < c.length; i++) {
    for (var j = 0; j < p.length; j++) {
      if (p[j].n == c[i].n) {
        console.log(c[i].n + " x" + c[i].q + " = " + (p[j].pr * c[i].q).toFixed(2));
        t = t + p[j].pr * c[i].q;
      }
    }
  }
  console.log("Subtotal: " + t.toFixed(2));
  var dis = 0;
  if (d == "SAVE10") {
    dis = t * 0.1;
  } else if (d == "FIXED5") {
    if (t > 5) {
      dis = 5;
    } else {
      dis = t;
    }
  } else if (d == "BULK15") {
    var cnt = 0;
    for (var k = 0; k < c.length; k++) {
      cnt = cnt + c[k].q;
    }
    if (cnt >= 5) {
      dis = t * 0.15;
    }
  }
  if (d != "") {
    console.log("Discount (" + d + "): -" + dis.toFixed(2));
  }
  var sh = 0;
  if (t - dis > 0 && t - dis < 50) {
    sh = 7;
  }
  console.log("Shipping: " + sh.toFixed(2));
  console.log("Total: " + tot().toFixed(2));
}

// watch a product to know when the price drops
function watch(u, em, n) {
  w.push({ u: u, em: em, n: n });
}

// change the price
function chg(n, np) {
  for (var i = 0; i < p.length; i++) {
    if (p[i].n == n) {
      var old = p[i].pr;
      p[i].pr = np;
      console.log("Price of " + n + ": " + old.toFixed(2) + " -> " + np.toFixed(2));
      if (np < old) {
        for (var j = 0; j < w.length; j++) {
          if (w[j].n == n) {
            console.log("[notification] Hi " + w[j].u + ", " + n + " is now " + np.toFixed(2) + " (was " + old.toFixed(2) + ")");
            console.log("[email to " + w[j].em + "] " + n + " dropped to " + np.toFixed(2));
          }
        }
      }
    }
  }
}

// old discount function, not used anymore
function oldDiscount(t) {
  if (t > 100) {
    return t * 0.05;
  }
  return 0;
}

// ---------- scenario ----------
addP("Laptop", 800, "Electronics", 5, "Dell", "Silver", undefined, "15 inch laptop");
addP("Headphones", 60, "Electronics", 20, "Sony", "Black", undefined, undefined);
addP("T-shirt", 15, "Clothes", 50, undefined, "Blue", "M", "Cotton t-shirt");
addP("Coffee mug", 8, "Kitchen", 3, undefined, undefined, undefined, undefined);
showP();

watch("Amina", "amina@mail.com", "Headphones");
watch("Yao", "yao@mail.com", "Headphones");
watch("Yao", "yao@mail.com", "Laptop");

doStuff("Laptop", 1);
doStuff("Headphones", 2);
doStuff("T-shirt", 3);
doStuff("Coffee mug", 1);
doStuff("Coffee mug", 1);
doStuff("Laptop", 10);
doStuff("Coffee mug", 5);
doStuff("Phone", 1);
printC();

setD("SAVE10");
printC();
setD("BULK15");
printC();
setD("FAKE50");

chg("Headphones", 45);
chg("Laptop", 850);
chg("Laptop", 799);
printC();

rem("T-shirt");
rem("Laptop");
rem("Headphones");
setD("FIXED5");
printC();

rem("Coffee mug");
setD("");
printC();
