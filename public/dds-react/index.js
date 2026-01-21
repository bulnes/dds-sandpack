import { jsx as i, jsxs as L, Fragment as en } from "react/jsx-runtime";
import { createContext as ct, useContext as dt, useEffect as Q, useState as U, forwardRef as he, useRef as E, useCallback as ae, useMemo as ve, useImperativeHandle as _e, Children as As, cloneElement as Cn, isValidElement as cl, createElement as cs, useLayoutEffect as dl } from "react";
import { createPortal as In } from "react-dom";
const Ta = ct(null), ul = () => {
  const e = dt(Ta);
  if (!e)
    throw new Error("useAccordionContext must be used within a DDSAccordionContext.Provider");
  return e;
}, ml = "[DDS]", zn = {
  log: "log",
  info: "info",
  warn: "warn",
  table: "table",
  error: "error"
}, pl = Object.values(zn);
let Us = !1, $a;
const fl = () => {
  var e;
  return !Us && window && (Us = new URLSearchParams((e = window == null ? void 0 : window.location) == null ? void 0 : e.search).has("dds-debug"), $a = pl), Us;
}, es = (e, t, ...n) => {
  fl() && $a.includes(e) && console && console[e](ml, t, ...n);
}, fe = {
  error: (e, ...t) => es(zn.error, e, ...t),
  info: (e, ...t) => es(zn.info, e, ...t),
  warn: (e, ...t) => es(zn.warn, e, ...t),
  table: (e, ...t) => es(zn.table, e, ...t),
  log: (e, ...t) => es(zn.log, e, ...t)
};
function Nt(e, t, n, r, s) {
  const a = typeof e < "u", o = typeof t < "u", l = typeof n < "u";
  Q(() => {
    a && l && fe.warn(
      `Contains both ${s[0]} and ${s[2]} props. Must be either controlled or uncontrolled (specify either the ${s[0]} prop, or the ${s[2]} prop, but not both).`
    ), a && !o && fe.warn(
      `You provided a ${s[0]} prop without an ${s[1]} handler. This will render a read-only output. If the output should be mutable use ${s[2]}. Otherwise, set ${s[1]}`
    );
  }, []);
  const [c, m] = U(e), u = typeof e < "u", d = typeof c < "u", [h, p] = U(
    u ? e : l ? n : r
  );
  return Q(() => {
    d && !u && (fe.warn(
      `You are changing from controlled to uncontrolled. It's likely that ${s[0]} has changed from a defined value to undefined.`
    ), p(c)), !d && u && (fe.warn(
      `You are changing from uncontrolled to controlled. It's likely that ${s[0]} has changed from undefined to a defined value.`
    ), p(e)), m(e);
  }, [e, c, u, d, s]), [u ? e : h, u ? o ? t : () => null : (f) => {
    o && t(f), p(f);
  }, u];
}
const hs = (e) => {
  const { focusedIndex: t = { y: -1 }, items: n, loop: r = !0 } = e, [s, a] = U(t), [o, l] = U(
    n[s.y]
  ), c = (p, y) => {
    if (n.every(({ inactive: f }) => f))
      return fe.error("KeyboardFocusProvider: No focusable items found"), -1;
    const _ = y === "up" ? p - 1 : p + 1, v = n[_];
    return v && !v.inactive ? _ : v && v.inactive ? c(_, y) : r ? c(y === "up" ? n.length : -1, y) : p;
  };
  return {
    focusedIndex: s,
    focusedItem: o,
    moveDown: () => {
      const p = c(s.y, "down");
      return a({ y: p }), l(n[p]), p;
    },
    moveTo: (p) => {
      if (!n[p]) {
        fe.error("KeyboardFocusProvider: Row index not found");
        return;
      }
      a({ y: p }), l(n[p]);
    },
    moveUp: () => {
      const p = c(s.y, "up");
      return a({ y: p }), l(n[p]), p;
    },
    resetIndex: () => {
      a({ y: -1 }), l(void 0);
    },
    setFocusedIndex: a
  };
}, A = {
  //Types
  undefined: (e) => e === void 0,
  null: (e) => e === null,
  false: (e) => e === !1,
  true: (e) => e === !0,
  falsy: (e) => !e,
  truthy: (e) => !!e,
  number: (e) => typeof e == "number" && !Number.isNaN(e),
  boolean: (e) => e === !0 || e === !1,
  string: (e) => typeof e == "string",
  emptyString: (e) => e === "",
  // eslint-disable-next-line @typescript-eslint/ban-types
  function: (e) => !!(e && typeof e == "function"),
  object: (e) => typeof e == "object" && Object.prototype.toString.call(e) === "[object Object]",
  date: (e) => Object.prototype.toString.call(e) === "[object Date]" && typeof e.getDate == "function" && !Number.isNaN(e.getDate()),
  array: (e) => Array.isArray(e),
  regexp: (e) => typeof e == "object" && Object.prototype.toString.call(e) === "[object RegExp]",
  minChars: (e) => A.match(`^.{${e},}$`),
  htmlElement: (e) => A.or(A.instanceof(HTMLElement), A.instanceof(Element))(e),
  //Math
  /**
   * Return if target > expect
   * @param {Number} expect
   * @returns {Boolean}
   */
  gt: (e) => (t) => !A.number(e) || !A.number(t) ? !1 : t > e,
  /**
   * Return if target >= expect
   * @param {Number} expect
   * @returns {Boolean}
   */
  gte: (e) => (t) => !A.number(e) || !A.number(t) ? !1 : t >= e,
  /**
   * Return if target < expect
   * @param {Number} expect
   * @returns {Boolean}
   */
  lt: (e) => (t) => !A.number(e) || !A.number(t) ? !1 : t < e,
  /**
   * Return if target <= expect
   * @param {Number} expect
   * @returns {Boolean}
   */
  lte: (e) => (t) => !A.number(e) || !A.number(t) ? !1 : t <= e,
  // Logical
  /**
   * Test if target === expected
   * @param {*} expect
   * @returns {Boolean}
   */
  eq: (e) => (t) => t === e,
  /**
   * Test if target !== expected
   * @param {*} expect
   * @returns {Boolean}
   */
  neq: (e) => (t) => t !== e,
  /**
   * Return if **value** is in btw startRange and endRange
   * @param {Number} startRange
   * @param {Number} endRange
   * @returns
   */
  inRange: (e, t) => (n) => !A.number(e) || !A.number(t) || !A.number(n) ? !1 : n >= e && n <= t,
  /**
   * All arguments must be a function.
   * They will called with **value**
   * All functions must return true to pass.
   * @param  {...any} args list of functions
   * @returns {Boolean}
   */
  and: (...e) => (t) => e.length ? e.reduce((n, r) => n = n && A.function(r) && r(t), !0) : !1,
  /**
   * All arguments must be a function.
   * They will called with **value**
   * At least one of the call must return true to pass
   * @param  {...any} args list of functions
   * @returns {(value: any) => boolean}
   */
  or: (...e) => (t) => e.length ? e.reduce((n, r) => n = n || A.function(r) && r(t), !1) : !1,
  /**
   * The argument must be a function.
   * It will be called with **value**
   * Returns the opposite boolean value from the return value of the function passed in
   * @param {...any} pattern
   * @returns {Boolean}
   */
  not: (e) => (t) => !e(t),
  /**
   * Test if value matches pattern
   * @param {String|RegExp} pattern
   * @returns {(value: any) => Boolean}
   */
  match: (e) => (t) => A.or(A.string, A.regexp)(e) && A.string(t) && !!t.match(e),
  /**
   * Test if all values from **list** exists in **refs**
   * refs:[a,b,c] list:[a,b] => true
   * refs:[a,b,c] list: [a,c] =>  false
   * refs:[a,b,c] list: [c] =>  false
   * @param {Array} refs list with expected values
   * @returns Boolean
   */
  includesList: (e) => (t) => !A.array(e) || !A.array(t) ? !1 : t.map((r) => e.includes(r)).filter((r) => !!r).length === t.length,
  /**
   * Test if **value** exists in refs (Uses Array includes)
   * @param {Array|String} refs
   * @returns {Function}
   */
  includes: (e) => (t) => e.includes(t),
  /**
   * Return if value is instanceof Instance
   * @param {*} Instance
   * @returns {Boolean}
   */
  instanceof: (e) => (t) => t instanceof e
}, hl = {
  srExpandAll: "All items expanded",
  srCollapseAll: "All items collapsed",
  expandButtonLabel: "Expand all",
  collapseButtonLabel: "Collapse all"
}, ts = {
  accordion: "dds__accordion",
  controls: "dds__accordion__control",
  expandAll: "dds__accordion__control__expand",
  collapseAll: "dds__accordion__control__collapse",
  screenReader: "dds__accordion__sr"
}, je = (e, t) => {
  const n = Object.assign({}, e), r = Object.assign({}, t);
  for (const s of Object.keys(r))
    if (A.object(r[s])) {
      if (A.undefined(n[s]) || A.null(n[s]))
        continue;
      Object.assign(r[s], je(n[s], r[s]));
    } else if (A.undefined(r[s]) || A.null(r[s])) {
      delete r[s];
      continue;
    }
  return Object.assign(n, r);
}, bl = he((e, t) => {
  const {
    animation: n = !0,
    children: r,
    defaultExpandedItems: s,
    expandedItems: a,
    independent: o = !0,
    localization: l,
    onExpandedItemsChange: c,
    showControls: m = !1
  } = e, u = je(hl, l), d = E(null), h = E(null), [p, y] = Nt(
    a,
    c,
    s,
    [],
    ["expandedItems", "onExpandedItemsChange", "defaultExpandedItems"]
  ), [_, v] = U([]), [f, w] = U(""), D = ae(
    (z) => {
      const F = _.find((R) => R.id === z);
      F && F.inactive || y(o ? p.includes(z) ? [] : [z] : p.includes(z) ? p.filter((R) => R !== z) : [...p, z]);
    },
    [p, o, _, y]
  ), C = ae((z) => {
    v((F) => [...F.filter((B) => B.id !== z.id), z]);
  }, []), x = ae((z) => {
    v((F) => [...F.filter((B) => B.id !== z.id)]);
  }, []), b = ae((z) => {
    P(), d.current = setTimeout(() => {
      w(z);
    }, 500), h.current = setTimeout(() => {
      w("");
    }, 2500);
  }, []), g = ae(() => {
    const z = [];
    _.forEach((F) => !F.inactive && z.push(F.id)), y(z), b(u == null ? void 0 : u.srExpandAll);
  }, [b, _, u, y]), N = ae(() => {
    y([]), b(u == null ? void 0 : u.srCollapseAll);
  }, [b, u, y]), $ = (z) => {
    const F = [];
    let R = 0;
    return {
      enhancedChildren: ((Y) => As.map(Y, (M) => {
        var ee;
        if (((ee = M == null ? void 0 : M.type) == null ? void 0 : ee.displayName) === "DDSAccordionItem") {
          const W = R++;
          return F.push({
            index: { y: W },
            inactive: !!M.props.inactive
          }), Cn(M, { index: { y: W } });
        }
        return M;
      }))(z),
      sortedChildren: F
    };
  }, { enhancedChildren: T, sortedChildren: I } = $(r), k = hs({ items: I }), P = () => {
    d.current && clearTimeout(d.current), h.current && clearTimeout(h.current);
  }, K = () => {
    if (!m)
      return null;
    const z = _.reduce((F, R) => R.inactive ? F : F + 1, 0);
    return /* @__PURE__ */ L("div", { className: ts.controls, children: [
      /* @__PURE__ */ i(
        "button",
        {
          type: "button",
          className: ts.expandAll,
          onClick: g,
          disabled: p.length === z,
          "aria-disabled": p.length === z,
          children: u.expandButtonLabel
        }
      ),
      /* @__PURE__ */ i(
        "button",
        {
          type: "button",
          className: ts.collapseAll,
          onClick: N,
          disabled: p.length === 0,
          "aria-disabled": p.length === 0,
          children: u.collapseButtonLabel
        }
      )
    ] });
  }, G = ve(
    () => ({
      animation: n,
      expandedItems: p,
      toggleItem: D,
      keyboardFocus: k,
      items: _,
      subscribeItem: C,
      unsubscribeItem: x
    }),
    [n, p, D, k, _, C, x]
  );
  return _e(
    t,
    () => ({
      collapseAll: N,
      expandAll: g,
      toggleItem: D
    }),
    [N, g, D]
  ), /* @__PURE__ */ i(Ta.Provider, { value: G, children: /* @__PURE__ */ L("div", { role: "region", className: ts.accordion, children: [
    K(),
    T,
    /* @__PURE__ */ i("div", { "aria-live": "polite", className: ts.screenReader, children: f })
  ] }) });
});
bl.displayName = "DDSAccordion";
const We = {
  collapsing: "collapsing",
  collapsed: "collapsed",
  preCollapsing: "preCollapsing",
  expanding: "expanding",
  expanded: "expanded"
}, Pt = {
  wrapper: "dds__accordion__item",
  focus: "dds__accordion__item--focus",
  expanded: "dds__accordion__item--expanded",
  inactive: "dds__accordion__item--inactive",
  collapsing: "dds__accordion__item--collapsing",
  expanding: "dds__accordion__item--expanding",
  heading: "dds__accordion__heading",
  button: "dds__accordion__button",
  icon: "dds__accordion__icon",
  content: "dds__accordion__content",
  body: "dds__accordion__body"
}, S = (...e) => e.reduce((t, n) => A.string(n) ? t += `${n} `.replace(/(^\s+|\s{2,})/, "") : A.array(n) ? t += n.reduce((r, s) => r + `${S(s)} `, "") : A.object(n) ? t += Object.entries(n).reduce((r, [s, a]) => A.string(s) && A.truthy(a) ? r += `${S(s)} ` : r, "") : t, "").trim(), $e = "dds__", xe = {
  base: `${$e}icon`
}, Ze = (e) => e.pathOnly ? e.path : `<svg class="${S({
  [xe.base]: !0,
  [e.class]: e.class
})}" viewBox="0 0 32 32" aria-hidden="true" focusable="false">${e.path}</svg>`, kn = (e = {}) => Ze({ ...e, path: '<path d="M30.48 7.24l-14.48 14.48-14.48-14.48-1.52 1.52 16 16 16-16z"/>' }), _l = (() => {
  let e = null;
  return { getSheet: () => {
    if (e) {
      if (e.parentNode)
        return e;
      e = null;
    }
    const n = Array.from(document.querySelectorAll('style, link[rel="stylesheet"]')), r = (s, a) => {
      if (s)
        return s;
      if (!a)
        return !1;
      try {
        a.sheet && a.sheet.cssRules && (s = a);
      } catch (o) {
        fe.warn(`DynamicCSS: failed to read sheet.cssRules on ${a}: ${o.message}`);
      }
      return s;
    };
    return e = n.reduce(r, null), e;
  } };
})(), ir = (e, t) => {
  if (typeof e != "string")
    return fe.error("createCSSClass: the first argument must be a string");
  if (e = e.trim(), !A.object(t))
    return fe.error("createCSSClass: the second argument must be an object");
  if (!e.length)
    return fe.error("createCSSClass: the className can't be empty");
  e.indexOf(`${$e}dynamic`) === -1 && fe.warn(`createCSSClass: dynamic classes should have the prefix: ${$e}dynamic`);
  const n = _l.getSheet();
  if (!n)
    return fe.error("createCSSClass: stylesheet not found");
  const r = Object.keys(t).reduce((l, c) => (l += `${c}:${t[c]};`, l), ""), s = `${e} {${r}}`;
  let a = -1, o = n.sheet.cssRules.length;
  for (; o > 0; )
    if (--o, n.sheet.cssRules[o].selectorText === e) {
      a = o;
      try {
        n.sheet.deleteRule(a);
        break;
      } catch (l) {
        return fe.error(
          `createCSSClass: failed delete old rule with same name ${e}`,
          l
        );
      }
    }
  try {
    return n.sheet.insertRule(s, n.sheet.cssRules.length), n.sheet.cssRules[n.sheet.cssRules.length - 1];
  } catch (l) {
    return fe.error(`createCSSClass: failed to create the new rule: ${l}`);
  }
};
function Me(e = 1e8, t = 999999999) {
  return e = Math.ceil(e), t = Math.floor(t), Math.floor(Math.random() * (t - e) + e);
}
const gl = (e, t, n, r = 60) => new Promise((s, a) => {
  if (!A.htmlElement(e))
    return a("argument *element* must implement HTMLElement");
  if (typeof t != "string")
    return a("argument *prop* must a string");
  if (typeof n != "string")
    return a("argument *val* must be a string");
  if (typeof r != "number")
    return a("argument *maxFrames* must a number");
  try {
    if (window.getComputedStyle(e)[t] === n)
      return s();
  } catch (c) {
    return a(c.message);
  }
  let o = 0;
  const l = () => {
    o++;
    const c = window.getComputedStyle(e)[t];
    if (o >= r)
      return a(`Reached maxFrames ${r} without expected results`);
    if (c === n)
      return s();
    window.requestAnimationFrame(l);
  };
  window.requestAnimationFrame(l);
}), vl = (e) => {
  const { children: t, label: n = "", inactive: r = !1, id: s, index: a = { y: -1 }, ...o } = e, {
    animation: l,
    expandedItems: c,
    toggleItem: m,
    keyboardFocus: u,
    items: d,
    subscribeItem: h,
    unsubscribeItem: p
  } = ul(), { focusedIndex: y, moveDown: _, moveUp: v, moveTo: f } = u, w = E(s || Me().toString()).current, D = E(null), C = E(null), x = E(null), b = E(!0), g = c.includes(w), N = y.y === a.y, [$, T] = U(0), [I, k] = U(
    g ? We.expanded : We.collapsed
  );
  Q(() => {
    const W = { id: w, inactive: r };
    return h(W), () => p(W);
  }, [w, r, h, p]), Q(() => {
    r && g && m(w);
  }, [w, r, g, m]), Q(() => {
    var W;
    y.y === a.y && ((W = x.current) == null || W.focus());
  }, [y.y, a.y]);
  const P = ae(() => {
    k(g ? We.expanded : We.collapsed);
  }, [g]);
  Q(() => {
    if ($ > 0) {
      const W = { height: `${$}px !important` }, q = `dds__dynamic-accordion-expanding-height-${$}`;
      !ir(`.${q}`, W) && P();
      const le = {
        height: `${$}px !important`,
        "transition-duration": "0s !important"
      }, ye = `dds__dynamic-accordion-collapsing-height-${$}`;
      !ir(`.${ye}`, le) && P();
    }
  }, [P, $]), Q(() => {
    var W;
    if (b.current)
      b.current = !1;
    else {
      C.current && T((W = C.current) == null ? void 0 : W.clientHeight);
      let q = I;
      g && (I === We.collapsed || I === We.collapsing) && (q = l ? We.expanding : We.expanded), !g && (I === We.expanded || I === We.expanding) && (q = l ? We.preCollapsing : We.collapsed), k(q);
    }
  }, [g, l, I]), Q(() => {
    if (I === We.preCollapsing && D.current && gl(D.current, "transitionDuration", "0s").then(() => k(We.collapsing)).catch((W) => {
      fe.warn(W), k(We.collapsed);
    }), I === We.expanding || I === We.collapsing) {
      const W = D.current;
      return W == null || W.addEventListener("transitionend", P), () => {
        W == null || W.removeEventListener("transitionend", P);
      };
    }
  }, [P, I]);
  const K = () => {
    m(w);
  }, G = (W) => {
    switch (W.key) {
      case "ArrowUp":
        W.preventDefault(), v();
        break;
      case "ArrowDown":
        W.preventDefault(), _();
        break;
      case "Home":
        W.preventDefault(), f(0);
        break;
      case "End":
        W.preventDefault(), f(d.length - 1);
        break;
    }
  }, z = () => {
    f(a.y);
  }, F = S(Pt.wrapper, {
    [Pt.expanding]: I === We.expanding,
    [Pt.expanded]: [We.expanded, We.collapsing, We.preCollapsing].includes(I),
    [Pt.collapsing]: I === We.collapsing,
    [Pt.inactive]: r,
    [Pt.focus]: N
  }), R = S(Pt.heading), B = S(Pt.button), Y = S(Pt.content, {
    [`dds__dynamic-accordion-expanding-height-${$}`]: I === We.expanding,
    [`dds__dynamic-accordion-collapsing-height-${$}`]: I === We.preCollapsing && l
  }), M = S(Pt.body), ee = S(Pt.icon);
  return /* @__PURE__ */ L("div", { ...o, className: F, id: s, children: [
    /* @__PURE__ */ i("h5", { className: R, children: /* @__PURE__ */ i(
      "button",
      {
        type: "button",
        id: `accordion-item-trigger-${w}`,
        ref: x,
        className: B,
        "aria-expanded": g,
        "aria-controls": `accordion-item-content-${w}`,
        disabled: r,
        dangerouslySetInnerHTML: {
          __html: `${n}${kn({ class: ee })}`
        },
        onClick: K,
        onFocus: z,
        onKeyDown: G
      }
    ) }),
    /* @__PURE__ */ i(
      "div",
      {
        ref: D,
        id: `accordion-item-content-${w}`,
        className: Y,
        role: "region",
        "aria-labelledby": `accordion-item-trigger-${w}`,
        "aria-hidden": !g,
        children: /* @__PURE__ */ i("div", { className: M, ref: C, children: t })
      }
    )
  ] });
};
vl.displayName = "DDSAccordionItem";
const Pa = ct(null), yr = () => {
  const e = dt(Pa);
  if (!e)
    throw new Error("useActionMenuContext must be used within a DDSActionMenuContext.Provider");
  return e;
}, Ma = "ActionMenu", yl = "dds__action-menu", st = {
  wrapper: yl,
  wrapperSm: "dds__action-menu--sm",
  wrapperIsPressing: "dds__action-menu--is-pressing",
  container: {
    base: "dds__action-menu__container",
    positioning: "dds__action-menu__container--positioning",
    visible: "dds__action-menu__container--visible"
  },
  menu: "dds__action-menu__menu",
  separator: "dds__action-menu__separator",
  item: "dds__action-menu__item",
  itemDestructive: "dds__action-menu__item--destructive",
  link: "dds__action-menu__link",
  linkDestructive: "dds__action-menu__link--destructive",
  option: "dds__action-menu__option",
  check: "dds__action-menu__check",
  groupTitle: "dds__action-menu__group__title",
  icon: "dds__action-menu__icon"
}, zr = {
  lg: "lg",
  sm: "sm"
}, wl = {
  "bottom-start": "bottom-start",
  "bottom-end": "bottom-end"
}, Cl = (e) => {
  const { overflow: t, overflowX: n, overflowY: r } = window.getComputedStyle(e);
  return /auto|scroll|overlay|hidden/.test(t + r + n);
}, js = {
  start: "start",
  end: "end"
}, j = {
  topStart: "top-start",
  top: "top",
  topEnd: "top-end",
  rightStart: "right-start",
  right: "right",
  rightEnd: "right-end",
  bottomStart: "bottom-start",
  bottom: "bottom",
  bottomEnd: "bottom-end",
  leftStart: "left-start",
  left: "left",
  leftEnd: "left-end"
}, Dl = [j.topStart, j.top, j.topEnd], xl = [j.rightStart, j.right, j.rightEnd], Sl = [j.bottomStart, j.bottom, j.bottomEnd], Il = [j.leftStart, j.left, j.leftEnd], La = (e) => {
  const t = [...Dl], n = [...xl], r = [...Sl], s = [...Il], a = [t, n, r, s];
  if (e.includes(js.end) && a.forEach((o) => o.reverse()), !e.includes(js.start) && !e.includes(js.end) && a.forEach((o) => o.sort()), e.includes(j.top))
    return t.concat(r, n, s);
  if (e.includes(j.right))
    return n.concat(s, r, t);
  if (e.includes(j.bottom))
    return r.concat(t, s, n);
  if (e.includes(j.left))
    return s.concat(n, t, r);
}, cr = (e, t = {
  inOffsetParent: !1,
  inOffsetParentScrollable: !1,
  offsetParent: null,
  offsetParentList: [],
  offsetParentScrollable: null
}) => !e.offsetParent || (t.offsetParentList.push(e.offsetParent), t.offsetParent === null && (t.offsetParent = e.offsetParent), t.inOffsetParent || (t.inOffsetParent = e.offsetParent !== document.body), t.inOffsetParent && Cl(e.offsetParent) && !t.offsetParentScrollable && (t.inOffsetParentScrollable = !0, t.offsetParentScrollable = e.offsetParent), e.offsetParent === document.body) ? t : cr(e.offsetParent, t);
function Un({
  trigger: e,
  target: t,
  placement: n,
  placementFallback: r = [],
  flip: s = !1,
  offsets: a = { x: 0, y: 0 },
  gutters: o = { x: 0, y: 0 },
  pointer: l = 0,
  pointerOffset: c = { x: 0, y: 0 },
  adjustToEdge: m = !1,
  _document: u = document,
  _window: d = window
}) {
  const {
    offsetParent: h,
    offsetParentScrollable: p,
    inOffsetParent: y,
    inOffsetParentScrollable: _
  } = cr(e), { offsetParent: v, inOffsetParent: f } = cr(t), w = _ ? Array.from(p.getClientRects())[0] : y ? Array.from(h.getClientRects())[0] : { top: 0, left: 0 }, D = f ? Array.from(v.getClientRects())[0] : { top: 0, left: 0 }, C = f ? {
    x: v.scrollLeft,
    y: v.scrollTop
  } : { x: d.scrollX, y: d.scrollY }, x = Array.from(e.getClientRects())[0], b = x.top, g = x.left, N = x.bottom, $ = x.right, T = x.width, I = x.height, k = T / 2, P = I / 2, K = x.top - D.top, G = x.left - D.left, z = x.bottom - D.top, F = x.right - D.left, R = Array.from(t.getClientRects());
  R.length || fe.error("[DDS] Can't getClientRects(), ensure the element is rendered and visible.");
  const B = R[0], Y = B.height, M = B.width, ee = M / 2, W = Y / 2, q = l / 2, le = l * Math.sqrt(2), ye = le - l, te = le / 2, V = ye / 2, ie = c.x + te > k ? c.x + te - k : 0, Se = c.y + te > P ? c.y + te - P : 0, Be = _ ? w.width : d.innerWidth, we = _ ? b - w.top : b, Te = _ ? w.bottom - N : d.innerHeight - N, be = _ ? g - w.left : g, ne = _ ? w.right - $ : u.body.clientWidth - $, ce = we + I, X = we + P, re = Te + I, me = Te + P, ge = be + T, De = be + k, J = ne + T, Ce = ne + k;
  let Ie = n;
  const pe = { left: 0, top: 0 }, de = { left: 0, top: 0 }, ue = M + o.x <= Be, Le = Y + o.y <= we, Je = W + o.y <= X, ze = Y + o.y <= ce, pt = Y + o.y <= Te, $t = W + o.y <= me, Ot = Y + o.y <= re, ft = M + o.x <= be, Gt = ee + o.x <= De, Zt = M + o.x <= ge, Ct = M + o.x <= ne, _n = ee + o.x <= Ce, sn = M + o.x <= J, Tn = (H) => {
    if (H === j.topStart)
      return Le && sn && be >= 0;
    if (H === j.topEnd)
      return Le && Zt && ne >= 0;
    if (H === j.top)
      return Le && Gt && _n;
    if (H === j.bottomStart)
      return pt && sn && be >= 0;
    if (H === j.bottomEnd)
      return pt && Zt && ne >= 0;
    if (H === j.bottom)
      return pt && Gt && _n;
    if (H === j.leftStart)
      return ft && Ot && we >= 0;
    if (H === j.leftEnd)
      return ft && ze && Te >= 0;
    if (H === j.left)
      return ft && Je && $t;
    if (H === j.rightStart)
      return Ct && Ot && we >= 0;
    if (H === j.rightEnd)
      return Ct && ze && Te >= 0;
    if (H === j.right)
      return Ct && Je && $t;
  }, Gn = () => {
    pe.top = K - Y - a.y + C.y;
  }, Zn = () => {
    pe.top = z + a.y + C.y;
  }, at = () => {
    pe.left = G - M - a.x + C.x;
  }, $n = () => {
    pe.left = F + a.x + C.x;
  }, Pn = (H) => {
    H.includes(j.top) && Gn(), H.includes(j.bottom) && Zn(), H.includes(j.left) && at(), H.includes(j.right) && $n();
  }, Mn = () => {
    pe.left = G - (M - T) / 2 + C.x;
  }, Ln = () => {
    pe.left = G + C.x - ie;
  }, ht = () => {
    pe.left = F - M + C.x + ie;
  }, Xt = () => {
    pe.top = K - (Y - I) / 2 + C.y;
  }, En = () => {
    pe.top = K + C.y - Se;
  }, O = () => {
    pe.top = z - Y + C.y + Se;
  }, oe = (H) => {
    (H === j.top || H === j.bottom) && Mn(), (H === j.left || H === j.right) && Xt(), (H === j.topStart || H === j.bottomStart) && Ln(), (H === j.topEnd || H === j.bottomEnd) && ht(), (H === j.leftStart || H === j.rightStart) && En(), (H === j.leftEnd || H === j.rightEnd) && O();
  }, Ne = () => {
    !Le && pt && (Ie = Ie.replace(j.top, j.bottom));
  }, Ge = () => {
    !pt && Le && (Ie = Ie.replace(j.bottom, j.top));
  }, gn = () => {
    !ft && Ct && (Ie = Ie.replace(j.left, j.right));
  }, Xn = () => {
    !Ct && ft && (Ie = Ie.replace(j.right, j.left));
  }, Jn = (H) => {
    H.includes(j.top) && Ne(), H.includes(j.bottom) && Ge(), H.includes(j.left) && gn(), H.includes(j.right) && Xn();
  }, Qn = () => {
    de.top = Y - q;
  }, Ks = () => {
    de.top = -q;
  }, Vs = () => {
    de.left = M - q;
  }, Z = () => {
    de.left = -q;
  }, Re = () => {
    de.left = ee - q;
  }, et = () => {
    de.left = V + c.x;
  }, Fn = () => {
    de.left = M - l - V - c.x;
  }, rn = () => {
    de.top = W - q;
  }, Ws = () => {
    de.top = V + c.y;
  }, Qo = () => {
    de.top = Y - l - V - c.y;
  }, el = (H) => {
    H.includes(j.top) && Qn(), H.includes(j.bottom) && Ks(), H.includes(j.left) && Vs(), H.includes(j.right) && Z(), (H === j.top || H === j.bottom) && Re(), (H === j.left || H === j.right) && rn(), (H === j.topStart || H === j.bottomStart) && et(), (H === j.topEnd || H === j.bottomEnd) && Fn(), (H === j.leftStart || H === j.rightStart) && Ws(), (H === j.leftEnd || H === j.rightEnd) && Qo();
  }, tl = () => {
    const H = ee + k - l;
    if (Gt) {
      if (!_n) {
        const Ee = ee - Ce + o.x;
        pe.left = pe.left - Math.min(Ee, H), de.left = Math.min(
          M - le,
          de.left + Ee
        );
      }
    } else {
      const Ee = ee - De + o.x;
      pe.left = pe.left + Math.min(Ee, H), de.left = Math.max(
        ye,
        de.left - Ee
      );
    }
  }, nl = () => {
    if (sn) {
      if (be < 0) {
        const H = Math.abs(be) + o.x, Ee = T - l;
        pe.left = pe.left + Math.min(H, Ee), de.left = Math.max(
          ye,
          de.left - H
        );
      }
    } else {
      const H = M - J + o.x, Ee = M - l;
      pe.left = pe.left - Math.min(H, Ee), de.left = Math.min(
        M - le,
        de.left + H
      );
    }
  }, sl = () => {
    if (Zt) {
      if (ne < 0) {
        const H = Math.abs(ne) + o.x, Ee = T - l;
        pe.left = pe.left - Math.min(H, Ee), de.left = Math.min(
          M - le,
          de.left + H
        );
      }
    } else {
      const H = M - ge + o.x, Ee = M - l;
      pe.left = pe.left + Math.min(H, Ee), de.left = Math.max(
        ye,
        de.left - H
      );
    }
  }, rl = () => {
    const H = W + P - l;
    if (Je) {
      if (!$t) {
        const Ee = W - me + o.y;
        pe.top = pe.top - Math.min(Ee, H), de.top = Math.min(
          Y - le,
          de.top + Ee
        );
      }
    } else {
      const Ee = W - X + o.y;
      pe.top = pe.top + Math.min(Ee, H), de.top = Math.max(
        ye,
        de.top - Ee
      );
    }
  }, al = () => {
    if (Ot) {
      if (we < 0) {
        const H = Math.abs(we) + o.y, Ee = I - l;
        pe.top = pe.top + Math.min(H, Ee), de.top = Math.max(
          ye,
          de.top - H
        );
      }
    } else {
      const H = Y - re + o.y, Ee = Y - l;
      pe.top = pe.top - Math.min(H, Ee), de.top = Math.min(
        Y - le,
        de.top + H
      );
    }
  }, ol = () => {
    if (ze) {
      if (Te < 0) {
        const H = Math.abs(Te) + o.y, Ee = I - l;
        pe.top = pe.top - Math.min(H, Ee), de.top = Math.min(
          Y - le,
          de.top + H
        );
      }
    } else {
      const H = Y - ce + o.y, Ee = Y - l;
      pe.top = pe.top + Math.min(H, Ee), de.top = Math.max(
        ye,
        de.top - H
      );
    }
  }, ll = (H) => {
    ue && (H.includes(j.left) && !ft || H.includes(j.right) && !Ct) && (Ie = Le ? j.top : pt ? j.bottom : Ie);
  }, il = (H) => {
    (H === j.top || H === j.bottom) && tl(), (H === j.left || H === j.right) && rl(), (H === j.topStart || H === j.bottomStart) && nl(), (H === j.topEnd || H === j.bottomEnd) && sl(), (H === j.leftStart || H === j.rightStart) && al(), (H === j.leftEnd || H === j.rightEnd) && ol();
  };
  if (s && r.length > 0 && !Tn(Ie)) {
    let H = !1;
    r.forEach((Ee) => {
      !H && Tn(Ee) && (Ie = Ee, H = !0);
    });
  } else
    s && Jn(n);
  return m && ll(Ie), Pn(Ie), oe(Ie), l > 0 && el(Ie), m && il(Ie), { position: pe, pointer: de, newPlacement: Ie };
}
const Pe = (e) => e.match(/[A-Z]{2,}(?=[A-Z][a-z]+[0-9]*|\b)|[A-Z]?[a-z]+[0-9]*|[A-Z]|[0-9]+/g).map((t) => t.toLowerCase()).join("-"), wr = he(
  (e, t) => {
    const {
      children: n,
      className: r,
      closeOnItemClick: s = !1,
      closeOnScroll: a,
      id: o,
      openOnArrowDown: l = !0,
      placement: c = wl["bottom-start"],
      size: m = zr.lg,
      trigger: u
    } = e, [d, h] = Nt(
      e.selectedOptions,
      e.onSelectionChange,
      e.defaultSelectedOptions,
      [],
      ["selectedOptions", "onSelectionChange", "defaultSelectedOptions"]
    ), [p, y] = U(!1), [_, v] = U(!1), f = (V) => {
      var ie, Se, Be;
      if (((ie = V == null ? void 0 : V.type) == null ? void 0 : ie.displayName) === "DDSActionMenuOption" || ((Se = V == null ? void 0 : V.type) == null ? void 0 : Se.displayName) === "DDSActionMenuLink" || ((Be = V == null ? void 0 : V.type) == null ? void 0 : Be.displayName) === "DDSActionMenuAction")
        return !0;
    }, w = (V) => {
      var ie;
      return (ie = V == null ? void 0 : V.props) == null ? void 0 : ie.children;
    }, D = (V) => {
      const ie = [];
      let Se = 0;
      const Be = (we) => As.map(we, (Te) => f(Te) ? (ie.push({
        index: { y: Se },
        inactive: Te.props.inactive
      }), Cn(Te, { index: { y: Se++ } })) : w(Te) ? Cn(
        Te,
        void 0,
        Be(Te.props.children)
      ) : Te);
      return {
        focusableItems: ie,
        enhancedChildren: Be(V)
      };
    }, { enhancedChildren: C, focusableItems: x } = D(n), b = hs({
      items: x
    }), { moveDown: g } = b, N = E(null), $ = E(null), T = E(null), I = Pe(Ma), k = E(Me()).current, P = `${I}-${k}`, K = ae(
      (V) => {
        _ && V.target !== N.current && (a && R(), G());
      },
      [a, p, _]
    );
    Q(() => (window.addEventListener("scroll", K, !0), () => {
      window.removeEventListener("scroll", K, !0);
    }), [K]), Q(() => {
      _ && p && g();
    }, [_, p]), Q(() => {
      G();
    }, [_]), _e(
      t,
      () => ({
        actionMenu: $.current,
        // Need to add the close function to the API so the Tabs component can close it when an option is selected,
        // if the customer wants it to close.
        close: R,
        default: $.current,
        selectedOptions: d
      }),
      [d]
    );
    const G = () => {
      if (!_) {
        y(!1);
        return;
      }
      if (!N.current || !T.current)
        return;
      const { position: V } = Un({
        trigger: T.current,
        target: N.current,
        flip: !0,
        placement: c
      });
      N.current.style.transform = `translate(
                ${V.left}px, ${V.top}px)`, y(!0);
    }, z = (V) => {
      _ ? R() : v((ie) => !ie), u.props.onClick && u.props.onClick(V);
    }, F = (V) => {
      switch (V.key) {
        case "ArrowDown":
          V.preventDefault(), l && B();
          break;
        case "Enter":
          V.preventDefault(), _ || B();
          break;
      }
      u.props.onKeyDown && u.props.onKeyDown(V);
    }, R = ae(
      (V = !0) => {
        var ie;
        b.resetIndex(), v(!1), V && ((ie = T.current) == null || ie.focus());
      },
      [b, T]
    ), B = () => {
      v((V) => !V);
    }, Y = (V) => {
      var Be;
      if (!V)
        return !0;
      const ie = (Be = N.current) == null ? void 0 : Be.contains(V), Se = T.current === V;
      return !ie && !Se;
    }, M = (V) => {
      _ && (Y(V.relatedTarget) && R(!1), u.props.onBlur && u.props.onBlur(V));
    }, W = Cn(u, {
      "aria-controls": P,
      "aria-haspopup": !0,
      "aria-expanded": _,
      ref: (V) => {
        if (!V)
          return;
        T.current = V.default ? V.default : V;
        const { ref: ie } = u;
        typeof ie == "function" ? ie(V) : ie && (ie.current = V);
      },
      onClick: z,
      onBlur: M,
      onKeyDown: F
    }), q = ve(
      () => ({
        close: R,
        closeOnItemClick: s,
        keyboardFocus: b,
        onSelectionChange: h,
        selectedOptions: d
      }),
      [R, s, b, h, d]
    ), le = S(
      st.wrapper,
      { [st.wrapperSm]: m !== zr.lg },
      r
    ), ye = S(
      st.container.base,
      {
        [st.container.visible]: _,
        [st.container.positioning]: p
      },
      r
    ), te = /* @__PURE__ */ i("div", { className: le, id: o || P, ref: $, children: /* @__PURE__ */ i(
      "div",
      {
        "aria-hidden": !_,
        className: ye,
        onBlur: M,
        ref: N,
        role: "presentation",
        tabIndex: -1,
        children: /* @__PURE__ */ i("ul", { className: st.menu, role: "menu", tabIndex: -1, children: C })
      }
    ) });
    return /* @__PURE__ */ L(Pa.Provider, { value: q, children: [
      W,
      In(te, document.body)
    ] });
  }
);
wr.displayName = "DDSActionMenu";
const kl = (e) => {
  const { "aria-label": t, children: n, id: r, label: s, ...a } = e, o = Pe(Ma), l = E(Me()).current, c = r || `${o}-groupId-${l}`;
  return /* @__PURE__ */ L("li", { ...a, role: "presentation", children: [
    (() => s ? /* @__PURE__ */ i("span", { className: st.groupTitle, id: c, children: s }) : null)(),
    /* @__PURE__ */ i("ul", { role: "group", "aria-labelledby": s ? c : void 0, "aria-label": t, children: n })
  ] });
};
kl.displayName = "DDSActionMenuGroup";
const Nl = {
  accessibility: "\\267f",
  "add-sqr": "\\229e",
  airplane: "\\1f6ea",
  "alarm-bell": "\\1f56d",
  "alarm-clock": "\\1f551",
  "alert-check-cir": "\\1f5f8",
  "alert-check-sqr": "\\1f5f9",
  "alert-error": "\\26d4",
  "alert-info-cir": "\\1f6c8",
  "alert-notice": "\\26a0",
  "app-window": "\\1f5d4",
  "arrow-cir-down": "\\2b73",
  "arrow-cir-left": "\\2b70",
  "arrow-cir-right": "\\2b72",
  "arrow-cir-up": "\\2b71",
  "arrow-down": "\\2193",
  "arrow-export": "\\2197",
  "arrow-left": "\\2190",
  "arrow-right": "\\2192",
  "arrow-tri-down": "\\25bd",
  "arrow-tri-left": "\\25c1",
  "arrow-tri-right": "\\25b7",
  "arrow-tri-solid-right": "\\23f5",
  "arrow-tri-up": "\\20e4",
  "arrow-up": "\\2191",
  assistance: "\\1f481",
  "audio-speaker": "\\1f508",
  "audio-speaker-mute": "\\1f507",
  "audio-speaker-on": "\\1f50a",
  "award-certificate": "\\1f397",
  "award-trophy": "\\1f3c6",
  "battery-charge": "\\1f50b",
  bolt: "\\1f5f2",
  bookmark: "\\1f516",
  "book-open": "\\1f4d6",
  brightness: "\\1f505",
  calculator: "\\1f5a9",
  calendar: "\\1f4c5",
  camera: "\\1f4f7",
  cancelled: "\\20e0",
  "capture-image": "\\2b",
  "card-credit": "\\1f4b4",
  "card-info": "\\1f4b3",
  "carry-case": "\\1f4bc",
  cart: "\\1f6d2",
  "chain-link": "\\1f587",
  "charge-back": "\\1f4b0",
  "chart-bars-axis": "\\1f4ca",
  "chart-bars-box": "\\1f4c9",
  "chart-insights": "\\1f4c8",
  "chat-bot": "\\1f916",
  "chat-dots": "\\1f4ac",
  check: "\\2713",
  "chevron-cir-down": "\\2b8b",
  "chevron-cir-left": "\\2b88",
  "chevron-cir-right": "\\2b8a",
  "chevron-cir-up": "\\2b89",
  "chevron-down": "\\fe40",
  "chevron-left": "\\2329",
  "chevron-right": "\\232a",
  "chevron-up": "\\fe3f",
  "chip-set": "\\25a6",
  clipboard: "\\1f4cb",
  clock: "\\1f552",
  "clock-arrow-left": "\\1f553",
  "clock-arrow-right": "\\1f555",
  clone: "\\1f5d7",
  "close-x": "\\1f5d9",
  "close-back": "\\2326",
  "close-cir": "\\1f5f5",
  "close-sqr": "\\1f5f7",
  cloud: "\\2601",
  "cloud-check": "\\1f329",
  "collapse-down-sqr": "\\23ec",
  "collapse-up-sqr": "\\23eb",
  comment: "\\1f5e8",
  compare: "\\2966",
  conversation: "\\1f5ea",
  "conversation-cir": "\\1f5eb",
  copy: "\\1f5c7",
  "copy-alt": "\\1f5cd",
  cube: "\\1f4e6",
  currency: "\\24",
  cursor: "\\261d",
  "d-display": "\\1f5b5",
  dashboard: "\\1f5e0",
  "data-center": "\\1f3e2",
  "data-compute": "\\1f5ad",
  datastore: "\\1f5ac",
  debug: "\\1f41e",
  "device-data-center": "\\1f5aa",
  "device-laptop": "\\1f5b4",
  "device-mobile": "\\1f581",
  "device-modular": "\\1f4bb",
  "device-monitor": "\\239a",
  "device-server": "\\1f5b6",
  "device-server-tower": "\\1f5a5",
  diagnostic: "\\1f5e1",
  "dimensions-weight": "\\1f4cf",
  "disc-software": "\\1f5b8",
  "doc-add": "\\1f5b9",
  "doc-arrow-left": "\\1f5ba",
  "doc-arrow-right": "\\1f5cb",
  "doc-lines": "\\1f5c8",
  "doc-reports": "\\1f5c9",
  document: "\\1f5cf",
  "download-alt": "\\2913",
  ear: "\\1f442",
  "energy-efficient": "\\1f333",
  "escalate-tri": "\\29cb",
  "exit-door": "\\21da",
  "eye-view-on": "\\1f441",
  fan: "\\274b",
  filter: "\\26db",
  fingerprint: "\\1f446",
  flag: "\\26ff",
  flame: "\\1f525",
  "flash-drive": "\\1f4bd",
  folder: "\\1f5c0",
  "folder-add": "\\1f5c2",
  "folder-arrow-right": "\\1f5bf",
  "full-screen": "\\1f5d6",
  gear: "\\2699",
  "globe-simple": "\\1f310",
  handle: "\\22ee",
  "hand-touch": "\\1f5a2",
  "hard-drive": "\\1f5ab",
  heart: "\\2661",
  "heart-filled": "\\2665",
  "help-cir": "\\2bd1",
  hinge: "\\1f5b3",
  home: "\\1f3e1",
  import: "\\21a7",
  "import-alt": "\\21a5",
  inbox: "\\1f4e5",
  "ink-toner": "\\1f5a8",
  key: "\\1f511",
  keyboard: "\\2328",
  "keyboard-mouse": "\\1f5a6",
  "laptop-generic": "\\1f5b7",
  lightbulb: "\\1f4a1",
  "line-dash": "\\e9ef",
  location: "\\254D",
  "lock-closed": "\\1f512",
  "lock-open": "\\1f513",
  "log-in": "\\2348",
  mail: "\\1f582",
  "mail-open": "\\1f586",
  "menu-closed": "\\2630",
  "microphone-off": "\\1f3a4",
  "minus-minimize": "\\2212",
  "missing-image": "\\26f6",
  mouse: "\\1f5b0",
  "mouse-cord": "\\1f5af",
  "movie-clapper": "\\1f3ac",
  "movie-clapper-play": "\\1f3a6",
  "music-note": "\\1f39d",
  "network-vert": "\\1f5a7",
  office: "\\1f3e3",
  overflow: "\\22ef",
  "paint-brush": "\\1f58c",
  "paint-palette": "\\1f3a8",
  "paper-clip": "\\1f4ce",
  partners: "\\270b",
  pause: "\\23f8",
  pencil: "\\1f589",
  "pencil-check": "\\1f58a",
  "pencil-mark": "\\1f58e",
  performance: "\\23f2",
  phone: "\\1f57e",
  pin: "\\1f4cc",
  "play-cir": "\\23ef",
  "popout-window": "\\2398",
  "pop-up-arrow": "\\21f1",
  "power-supply": "\\1f50c",
  printer: "\\1f4e0",
  projector: "\\1f4fe",
  recycle: "\\2672",
  "recycle-bin": "\\267b",
  redo: "\\2b8e",
  "redo-move": "\\27f3",
  "refresh-spin": "\\1f5d8",
  "remove-cir": "\\229d",
  "remove-sqr": "\\229f",
  reset: "\\27f2",
  restore: "\\2b79",
  save: "\\2357",
  "save-disk": "\\1f4be",
  scale: "\\2912",
  search: "\\1f50d",
  "search-arrow-left": "\\1f50e",
  "search-back": "\\23ee",
  "search-forward": "\\23ed",
  share: "\\21b7",
  shield: "\\26c9",
  "shield-check": "\\26ca",
  "slider-vert": "\\1f39a",
  snapshot: "\\2bd0",
  snowflake: "\\2744",
  "sort-horiz": "\\2b82",
  "sort-vert": "\\296e",
  sparkles: "\\2728",
  star: "\\2729",
  "star-filled": "\\2605",
  stop: "\\23f9",
  "sync-horiz": "\\2b94",
  tag: "\\1f3f7",
  "thumb-down": "\\1f44e",
  "thumb-up": "\\1f44d",
  trash: "\\1f5d1",
  tv: "\\1f4fa",
  undo: "\\2b8c",
  "undo-move": "\\2b6e",
  upload: "\\2b6b",
  user: "\\1f469",
  "user-group": "\\1f46a",
  "user-groups": "\\1f46b",
  "view-column": "\\25a5",
  "view-grid": "\\25a4",
  "view-grid-alt": "\\25a9",
  warranty: "\\1f5f0",
  "weight-bell": "\\1f514",
  wifi: "\\1f4e1",
  "wrench-single": "\\1f527",
  "wrench-tools": "\\1f6e0"
}, Tl = {
  "alert-error-filled": "\\e800",
  "alert-info-cir-filled": "\\e801",
  "alert-info-sqr-filled": "\\e802",
  "alert-notice-filled": "\\e803",
  "wifi-none": "\\e900",
  "globe-location": "\\e901",
  "brand-skype": "\\e902",
  "gift-card": "\\e903",
  metadata: "\\e904",
  objects: "\\e905",
  "play-sqr": "\\e906",
  "plus-add": "\\e907",
  "sort-az": "\\e908",
  ellipsis: "\\e909",
  arrange: "\\e910",
  volume: "\\e911",
  "arrow-tri-solid-stacked": "\\e912",
  "popout-double-condense-vertical": "\\e913",
  "popout-double-condense": "\\e914",
  barbell: "\\e915",
  expand: "\\e916",
  "currency-coins-pounds": "\\e917",
  "currency-coins-rupees": "\\e918",
  "currency-coins-yen": "\\e919",
  "audio-card": "\\e920",
  "popout-double-vertical": "\\e921",
  "audio-speaker-levels": "\\e922",
  "device-desktop": "\\e923",
  "audio-speaker-off": "\\e924",
  "calendar-add": "\\e925",
  "calendar-check": "\\e926",
  "calendar-remove": "\\e927",
  "heart-half-filled": "\\e928",
  "battery-empty": "\\e929",
  "star-half-filled": "\\e930",
  "thumb-down-filled": "\\e931",
  "thumb-up-filled": "\\e932",
  "brand-alienware": "\\e933",
  "brand-dell": "\\e934",
  "brand-dellemc": "\\e935",
  "brand-delltechnologies": "\\e937",
  "brand-delltechnologiesvert": "\\e938",
  "bookmark-filled": "\\e939",
  // #### (e940) next icon marker ####
  "card-swipe-left": "\\e941",
  "card-swipe-right": "\\e942",
  "charge-back-folder": "\\e947",
  "charge-back-report": "\\e948",
  "clipboard-check": "\\e959",
  "cloud-document": "\\e968",
  "cloud-iq": "\\e969",
  "column-add": "\\e971",
  "comment-add": "\\e973",
  "comment-check": "\\e974",
  deploy: "\\e984",
  "device-laptop-detachable": "\\e987",
  "device-lock-screen": "\\e988",
  "device-storage-array": "\\e990",
  "device-switch-blade": "\\e991",
  "device-switch-blade-2U": "\\e992",
  "device-tablet-horiz": "\\e993",
  "device-tablet-vert": "\\e994",
  "device-thin-client": "\\e995",
  "disc-arrow-down": "\\e998",
  "disc-arrow-up": "\\e999",
  "brand-dell-gaming": "\\e90a",
  "tag-deal": "\\e90b",
  "alert-info-sqr": "\\e90c",
  "user-directory": "\\e90d",
  "brand-windows": "\\e90e",
  "app-window-search": "\\e90f",
  "currency-coins-indian-rupees": "\\e91a",
  "currency-coins-generic": "\\e91b",
  "currency-coins-euros": "\\e91c",
  "add-cir": "\\e91d",
  "game-controller": "\\e91e",
  "gaming-desktop": "\\e91f",
  "battery-horiz-empty": "\\e92a",
  "battery-horiz-full": "\\e92b",
  "battery-horiz-half": "\\e92c",
  "battery-vert-full": "\\e92d",
  "battery-vert-half": "\\e92e",
  bluetooth: "\\e92f",
  "calendar-search": "\\e93c",
  "check-property": "\\e94e",
  "clipboard-lines": "\\e95a",
  "clipboard-notes": "\\e95b",
  "clipboard-remove": "\\e95c",
  "clipboard-search": "\\e95d",
  "cloud-restore": "\\e96a",
  "cloud-upload": "\\e96b",
  "cloud-wireless": "\\e96c",
  "collapse-down": "\\e96d",
  "collapse-up": "\\e96f",
  "currency-coins": "\\e97c",
  "cursor-clock": "\\e97e",
  "device-nodes": "\\e98c",
  "device-screen-size": "\\e98d",
  "disc-check": "\\e99a",
  "disc-insert": "\\e99b",
  "disc-recovery": "\\e99c",
  "disc-secure": "\\e99d",
  "disc-system": "\\e99f",
  "doc-check": "\\e9a3",
  "doc-cube": "\\e9a4",
  "doc-manual": "\\e9a6",
  "docs-copy-alt": "\\e9a8",
  "doc-search": "\\e9a9",
  "doc-secure": "\\e9aa",
  "doc-settings": "\\e9ab",
  "doc-support": "\\e9ac",
  download: "\\e9ae",
  "eye-view-off": "\\e9b6",
  "filter-add": "\\e9ba",
  "filter-clear": "\\e9bb",
  "filter-move": "\\e9bc",
  "filter-remove": "\\e9bd",
  "folder-arrow-up": "\\e9c5",
  "folder-media": "\\e9c6",
  "gear-arrow": "\\e9c9",
  "gear-wrench": "\\e9ca",
  "graphics-card": "\\e9cd",
  "hand-touch-screen": "\\e9d0",
  "hd-generic": "\\e9d2",
  headphones: "\\e9d3",
  headset: "\\e9d4",
  heat: "\\e9d5",
  "help-sqr": "\\e9d7",
  "host-server": "\\e9d9",
  "host-server-hex": "\\e9da",
  "host-server-rack": "\\e9db",
  "inbox-arrow-down": "\\e9df",
  infrastructure: "\\e9e0",
  keypad: "\\e9e5",
  lcd: "\\e9e7",
  "location-play": "\\e9ea",
  "log-out": "\\e9ee",
  leaf: "\\e9eh",
  "manage-info": "\\e9f1",
  "management-software": "\\e9f2",
  memory: "\\e9f3",
  "memory-card-reader": "\\e9f4",
  "memory-sd-card": "\\e9f5",
  microchip: "\\e9f8",
  "microphone-on": "\\e9fa",
  migrate: "\\e9fb",
  minimize: "\\e9fc",
  "2-in-1": "\\eaa3",
  "pre-seed": "\\eaa4",
  receipt: "\\eaa5",
  resolution: "\\ea9f",
  "brand-xps": "\\eaa6",
  "data-protection": "\\eaa7",
  "hyper-converged-infrastructure": "\\eaa8",
  unpin: "\\eaa9",
  "network-connected": "\\ea04",
  "network-horiz": "\\ea05",
  "network-share": "\\ea06",
  "network-vert-disable": "\\ea08",
  partnership: "\\ea09",
  // Deepcode ignore NoHardcodedPasswords: this is a false positive, the stored info reffers to an icon, not a password, the name password identifies that it is a password icon
  password: "\\ea12",
  "pause-sqr": "\\ea14",
  "pencil-remove": "\\ea18",
  "popout-double": "\\ea21",
  "popout-share": "\\ea22",
  "popout-window-arrow": "\\ea24",
  "pop-up-arrow-corner": "\\ea26",
  "port-double": "\\ea27",
  "power-off": "\\ea28",
  "power-on": "\\ea29",
  protractor: "\\ea31",
  pulse: "\\ea32",
  puzzle: "\\ea33",
  qos: "\\ea34",
  rack: "\\ea35",
  rss: "\\ea40",
  "search-arrow-right": "\\ea46",
  "server-rack-arrow-right": "\\ea49",
  shipping: "\\ea50",
  "skip-forward": "\\ea51",
  "skip-to-end": "\\ea52",
  "skip-to-front": "\\ea53",
  "slider-horiz": "\\ea54",
  "smart-select": "\\ea56",
  "social-networking": "\\ea59",
  "start-up": "\\ea61",
  suspend: "\\ea63",
  "sync-vert": "\\ea65",
  "task-check": "\\ea68",
  "task-check-progress": "\\ea69",
  usb: "\\ea73",
  "user-about": "\\ea75",
  "user-add": "\\ea76",
  "user-check": "\\ea77",
  "user-cir": "\\ea78",
  "user-cir-add": "\\ea79",
  "user-group-disable": "\\ea80",
  "user-groups-disable": "\\ea82",
  "user-lock": "\\ea83",
  "user-remove": "\\ea84",
  "user-search": "\\ea85",
  "user-unlock": "\\ea86",
  "video-card": "\\ea87",
  "view-detailed": "\\ea89",
  "web-camera": "\\ea92",
  "web-camera-hd": "\\ea93",
  "wifi-simple": "\\ea96",
  "windows-support": "\\ea97",
  "wrench-cir": "\\ea98",
  "wrench-double": "\\ea99",
  "package-closed": "\\ea0c",
  "package-open": "\\ea0d",
  "pie-chart": "\\ea1b",
  "pie-chart-solid": "\\ea1c",
  "power-supply-cord": "\\ea2b",
  "power-supply-double": "\\ea2c",
  processor: "\\ea2e",
  productivity: "\\ea2f",
  "removable-storage-usb": "\\ea3b",
  "server-rack-search": "\\ea4a",
  "server-rack-support": "\\ea4b",
  "shield-protect": "\\ea4f",
  "sort-za": "\\ea5d",
  "speaker-double": "\\ea5e",
  stack: "\\ea5f",
  toolbox: "\\ea6c",
  "trending-down": "\\ea6a",
  "trending-up": "\\ea6b",
  "touch-pad": "\\ea6d",
  translate: "\\ea6e",
  "task-check-filled": "\\ea6f",
  "user-cir-remove": "\\ea7a",
  "user-contact": "\\ea7b",
  "user-disable": "\\ea7d",
  "user-group-chat": "\\ea7f",
  "view-list": "\\ea8c",
  "view-row": "\\ea8d",
  "view-table": "\\ea8e",
  virtualization: "\\ea8f",
  "wrench-manage": "\\ea9a",
  "zoom-in": "\\ea9d",
  "zoom-out": "\\ea9e"
}, $l = /* @__PURE__ */ Object.assign(
  {},
  Nl,
  Tl
);
Object.keys($l).reduce((e, t) => (e[t] = t, e), {});
const qs = {
  "font-icon": "font-icon",
  svg: "svg"
}, Pl = he((e, t) => {
  const { className: n, name: r, ...s } = e;
  return /* @__PURE__ */ i("svg", { ...s, className: n, focusable: "false", ref: t, children: /* @__PURE__ */ i("use", { xlinkHref: `#${xe.base}--${r}` }) });
}), Ml = he((e, t) => {
  const { className: n, ...r } = e;
  return /* @__PURE__ */ i("span", { ...r, "aria-hidden": "true", className: n, ref: t });
}), mt = he((e, t) => {
  const { type: n = qs["font-icon"], name: r, className: s, ...a } = e, o = E(null);
  _e(t, () => ({
    default: o.current,
    icon: o.current
  }));
  const l = S(
    xe.base,
    {
      [`${xe.base}--${r}`]: n === qs["font-icon"]
    },
    s
  );
  return n === qs["font-icon"] ? /* @__PURE__ */ i(
    Ml,
    {
      ...a,
      className: l,
      name: r,
      ref: o
    }
  ) : /* @__PURE__ */ i(
    Pl,
    {
      ...a,
      className: l,
      name: r,
      ref: o
    }
  );
});
mt.displayName = "DDSIcon";
const Ea = (e) => {
  const {
    children: t,
    className: n,
    destructive: r,
    inactive: s,
    icon: a,
    index: o = { y: -1 },
    // since index is optional, we need to provide a default value
    onClick: l = () => null,
    ...c
  } = e, { close: m, closeOnItemClick: u, keyboardFocus: d } = yr(), { moveDown: h, moveUp: p, focusedItem: y, setFocusedIndex: _ } = d, v = E(null);
  Q(() => {
    var x, b;
    ((x = y == null ? void 0 : y.index) == null ? void 0 : x.y) === (o == null ? void 0 : o.y) && ((b = v.current) == null || b.focus());
  }, [y]);
  const f = (x) => {
    switch (x.key) {
      case "ArrowDown":
        x.preventDefault(), h();
        break;
      case "ArrowUp":
        x.preventDefault(), p();
        break;
      case "Escape":
        m();
        break;
      case "Enter":
        u && m();
        break;
    }
  }, w = (x) => {
    u && m(), _(o), l(x);
  }, D = () => {
    if (!a)
      return null;
    const x = S(st.icon);
    if (A.string(a))
      return /* @__PURE__ */ i(mt, { name: a, className: x });
    const b = S(x, a.className);
    return /* @__PURE__ */ i(mt, { className: b, ...a });
  }, C = S(
    st.option,
    {
      [st.itemDestructive]: r
    },
    n
  );
  return /* @__PURE__ */ i("li", { className: C, role: "none", children: /* @__PURE__ */ L(
    "button",
    {
      ...c,
      "aria-disabled": s,
      disabled: s,
      onClick: w,
      onKeyDown: f,
      ref: v,
      role: "menuitem",
      tabIndex: -1,
      type: "button",
      children: [
        D(),
        /* @__PURE__ */ i("span", { children: t })
      ]
    }
  ) });
};
Ea.displayName = "DDSActionMenuAction";
const Yt = ({ icon: e, className: t }) => {
  if (!e)
    return null;
  if (A.string(e))
    return /* @__PURE__ */ i(mt, { name: e, className: t });
  const n = S(t, e.className);
  return /* @__PURE__ */ i(mt, { ...e, className: n });
}, Ll = (e) => {
  const {
    children: t,
    className: n,
    destructive: r,
    icon: s,
    inactive: a,
    index: o = { y: -1 },
    // since index is optional, we need to provide a default value
    onClick: l = () => null,
    ...c
  } = e, { close: m, closeOnItemClick: u, keyboardFocus: d } = yr(), { focusedItem: h, moveDown: p, moveUp: y, setFocusedIndex: _ } = d, v = E(null);
  Q(() => {
    var C, x;
    ((C = h == null ? void 0 : h.index) == null ? void 0 : C.y) === (o == null ? void 0 : o.y) && ((x = v.current) == null || x.focus());
  }, [h]);
  const f = (C) => {
    u && m(), _(o), l(C);
  }, w = (C) => {
    switch (C.key) {
      case "ArrowDown":
        C.preventDefault(), p();
        break;
      case "ArrowUp":
        C.preventDefault(), y();
        break;
      case "Escape":
        m();
        break;
      case "Enter":
        u && m();
        break;
    }
  }, D = S(
    st.link,
    {
      [st.linkDestructive]: r
    },
    n
  );
  return /* @__PURE__ */ i("li", { className: D, role: "none", children: /* @__PURE__ */ L(
    "a",
    {
      ...c,
      "aria-disabled": a,
      onClick: f,
      onKeyDown: w,
      ref: v,
      role: "menuitem",
      tabIndex: -1,
      children: [
        Yt({ icon: s, className: st.icon }),
        t
      ]
    }
  ) });
};
Ll.displayName = "DDSActionMenuLink";
const Cr = (e = {}) => Ze({ ...e, path: '<path d="M11.86 26.12l-11.86-11.5 1.42-1.48 10.46 10.16 18.72-17.42 1.4 1.5z"/>' }), ds = (e) => {
  const {
    children: t,
    className: n,
    icon: r,
    inactive: s,
    index: a = { y: -1 },
    // since index is optional, we need to provide a default value
    onClick: o = () => null,
    value: l,
    ...c
  } = e, { close: m, keyboardFocus: u, onSelectionChange: d, selectedOptions: h } = yr(), { focusedItem: p, moveDown: y, moveUp: _, setFocusedIndex: v } = u, f = E(null);
  Q(() => {
    var $, T;
    (($ = p == null ? void 0 : p.index) == null ? void 0 : $.y) === (a == null ? void 0 : a.y) && ((T = f.current) == null || T.focus());
  }, [p]);
  const w = h.includes(l), D = ($) => {
    switch ($.key) {
      case "ArrowDown":
        $.preventDefault(), y();
        break;
      case "ArrowUp":
        $.preventDefault(), _();
        break;
      case "Escape":
        m();
        break;
    }
  }, C = () => w ? h.filter(($) => $ !== l) : [...h, l], x = ($) => {
    v(a), o($), d(C());
  }, b = () => {
    if (!r)
      return null;
    const $ = S(st.icon);
    if (A.string(r))
      return /* @__PURE__ */ i(mt, { name: r, className: $ });
    const T = S($, r.className);
    return /* @__PURE__ */ i(mt, { className: T, ...r });
  }, g = () => {
    const $ = S(xe.base, st.check);
    return /* @__PURE__ */ i(
      "svg",
      {
        "aria-hidden": "true",
        className: $,
        dangerouslySetInnerHTML: { __html: Cr({ pathOnly: !0 }) },
        focusable: "false",
        viewBox: "0 0 32 32"
      }
    );
  }, N = S(st.option, n);
  return /* @__PURE__ */ i("li", { className: N, role: "none", children: /* @__PURE__ */ L(
    "button",
    {
      ...c,
      "aria-checked": w,
      "aria-disabled": s,
      className: n,
      disabled: s,
      onClick: x,
      onKeyDown: D,
      ref: f,
      role: "menuitemcheckbox",
      tabIndex: -1,
      type: "button",
      children: [
        b(),
        /* @__PURE__ */ i("span", { children: t }),
        g()
      ]
    }
  ) });
};
ds.displayName = "DDSActionMenuOption";
const Fa = (e) => {
  const { className: t } = e, n = S(st.separator, t);
  return /* @__PURE__ */ i("li", { className: n, role: "separator", "aria-orientation": "horizontal" });
};
Fa.displayName = "DDSActionMenuSeparator";
const Br = {
  informative: "informative",
  error: "error",
  gray: "gray",
  success: "success",
  warning: "warning",
  brand: "brand"
}, Or = {
  light: "light",
  medium: "medium",
  heavy: "heavy"
}, Rn = {
  microdot: "microdot",
  dot: "dot",
  mini: "mini",
  sm: "sm",
  md: "md",
  lg: "lg"
}, vn = {
  base: "dds__badge",
  label: "dds__badge__label",
  sizes: {
    md: "dds__badge--md",
    sm: "dds__badge--sm",
    mini: "dds__badge--mini",
    dot: "dds__badge--dot",
    microdot: "dds__badge--microdot"
  },
  colors: {
    success: "dds__badge--success",
    warning: "dds__badge--warning",
    error: "dds__badge--error",
    gray: "dds__badge--gray",
    brand: "dds__badge--brand"
  },
  emphases: {
    heavy: "dds__badge--heavy",
    medium: "dds__badge--medium",
    light: "dds__badge--light"
  },
  icon: "dds__badge__icon"
}, Dr = he((e, t) => {
  const {
    children: n,
    className: r,
    color: s = Br.informative,
    emphasis: a = Or.heavy,
    icon: o,
    size: l = Rn.lg,
    ...c
  } = e, m = E(null);
  _e(t, () => ({
    default: m.current
  }));
  const u = S(
    vn.base,
    {
      [vn.colors[s]]: s !== Br.informative,
      [vn.emphases[a]]: a !== Or.heavy,
      [vn.sizes[l]]: l !== Rn.lg
    },
    r
  );
  return /* @__PURE__ */ L("span", { ...c, className: u, ref: m, children: [
    (() => {
      if (!o || l !== Rn.lg && l !== Rn.md)
        return null;
      const h = A.string(o) ? { name: o, className: vn.icon } : { ...o, className: S(vn.icon, o.className) };
      return /* @__PURE__ */ i(mt, { ...h });
    })(),
    /* @__PURE__ */ i("span", { className: vn.label, children: l !== Rn.dot && l !== Rn.microdot ? n : null })
  ] });
});
Dr.displayName = "DDSBadge";
const _s = {
  base: "dds__blockquote",
  content: "dds__blockquote-content",
  layout: {
    start: "",
    center: "dds__blockquote--center",
    end: "dds__blockquote--end"
  }
}, Ys = {
  start: "start",
  center: "center",
  end: "end"
}, El = he(
  (e, t) => {
    const { children: n, className: r, figcaption: s, alignment: a = Ys.start, ...o } = e, l = E(null);
    _e(t, () => ({
      default: l.current
    }));
    const c = S(
      _s.base,
      {
        [_s.layout.center]: a === Ys.center,
        [_s.layout.end]: a === Ys.end
      },
      r
    );
    return /* @__PURE__ */ L("figure", { ...o, ref: l, className: c, children: [
      /* @__PURE__ */ i("blockquote", { className: _s.content, children: n }),
      s && /* @__PURE__ */ i("figcaption", { children: s })
    ] });
  }
);
El.displayName = "DDSBlockquote";
const Fl = "Breadcrumb", Rl = {
  list: "dds__breadcrumb",
  listItem: "dds__breadcrumb__item",
  button: "dds__breadcrumb__button",
  mobileIcon: "dds__breadcrumb__mobile-icon",
  homeIcon: "dds__breadcrumb__home-icon"
}, zl = {
  srExpandLabel: "expand {number} more levels",
  srAriaLabel: "breadcrumb"
}, At = {
  ...Rl,
  srOnly: "dds__breadcrumb--sr-only"
}, bs = (e = {}) => Ze({ ...e, path: '<path d="M24.76 1.52l-1.52-1.52-16 16 16 16 1.52-1.52-14.48-14.48z"/>' }), Bl = he(
  (e, t) => {
    const { "aria-label": n = "breadcrumb", id: r, items: s, localization: a, ...o } = e, l = je(zl, a), [c, m] = U(
      s.length > 4 ? !1 : void 0
    ), u = E(null), d = E(r || Me().toString()).current, h = Pe(Fl), p = r || `${h}-${d}`, y = `${h}-list-${d}`, _ = () => {
      m(!0);
    }, v = (b) => {
      (b.key === "Enter" || b.key === " ") && m(!0);
    }, f = () => {
      const { icon: b = "home", iconSrLabel: g = "Home", ...N } = s[0];
      return /* @__PURE__ */ i("li", { className: At.listItem, children: /* @__PURE__ */ L("a", { ...N, children: [
        Yt({ icon: b, className: At.homeIcon }),
        /* @__PURE__ */ i("span", { className: At.srOnly, children: g })
      ] }) });
    }, w = () => {
      if (!(s.length <= 4))
        return /* @__PURE__ */ i("li", { className: At.listItem, children: /* @__PURE__ */ i(
          "a",
          {
            "aria-expanded": c,
            "aria-controls": y,
            "aria-label": l.srExpandLabel.replace(
              "{number}",
              `${s.length - 4}`
            ),
            className: At.button,
            onClick: _,
            onKeyDown: v,
            tabIndex: 0,
            role: "button",
            children: "..."
          }
        ) });
    }, D = () => {
      const b = s.length - 1;
      return s.slice(1, b).map(($, T) => {
        const { children: I } = $;
        return T < b ? /* @__PURE__ */ i("li", { className: At.listItem, children: /* @__PURE__ */ i("a", { ...$, children: I }) }, T) : /* @__PURE__ */ L("li", { className: At.listItem, children: [
          /* @__PURE__ */ i(
            "svg",
            {
              className: x,
              viewBox: "0 0 32 32",
              "aria-hidden": "true",
              focusable: "false",
              dangerouslySetInnerHTML: {
                __html: bs({ pathOnly: !0 })
              }
            }
          ),
          /* @__PURE__ */ i("a", { ...$, children: I })
        ] }, T);
      });
    }, C = () => {
      const b = s[s.length - 1];
      return /* @__PURE__ */ i("li", { "aria-current": "page", className: At.listItem, children: b.children });
    };
    _e(t, () => ({
      default: u.current
    }));
    const x = S(xe.base, At.mobileIcon);
    return /* @__PURE__ */ i("nav", { ...o, id: p, "aria-label": n, ref: u, children: /* @__PURE__ */ L("ol", { id: y, className: At.list, "aria-expanded": c, children: [
      f(),
      w(),
      D(),
      C()
    ] }) });
  }
);
Bl.displayName = "DDSBreadcrumb";
const Ps = {
  primary: "primary",
  secondary: "secondary",
  tertiary: "tertiary"
}, Ar = {
  default: "default",
  destructive: "destructive",
  transactional: "transactional",
  editorial: "editorial",
  editorialLight: "editorial-light"
}, Ms = {
  mini: "mini",
  sm: "sm",
  md: "md",
  lg: "lg"
}, xt = {
  start: "start",
  end: "end"
}, Xe = {
  base: "dds__button",
  block: "dds__button--block",
  kinds: {
    primary: "",
    secondary: "dds__button--secondary",
    tertiary: "dds__button--tertiary"
  },
  colors: {
    default: "",
    destructive: "dds__button--destructive",
    transactional: "dds__button--transactional",
    editorial: "dds__button--editorial",
    editorialLight: "dds__button--editorial-light"
  },
  sizes: {
    mini: "dds__button--mini",
    sm: "dds__button--sm",
    md: "dds__button--md",
    lg: ""
  },
  withIcon: {
    start: "dds__button__icon--start",
    end: "dds__button__icon--end",
    only: "dds__button__icon"
  }
}, gt = he((e, t) => {
  const {
    block: n = !1,
    children: r,
    className: s,
    color: a = Ar.default,
    icon: o,
    iconOnly: l = !1,
    iconPlacement: c = xt.start,
    inactive: m = !1,
    kind: u = Ps.primary,
    size: d = Ms.lg,
    ...h
  } = e, p = E(null);
  _e(t, () => ({
    button: p.current,
    default: p.current
  }));
  const y = a === "editorial-light" ? "editorialLight" : a, _ = S(
    {
      [Xe.base]: !0,
      [Xe.block]: n,
      [Xe.colors[y]]: a !== Ar.default,
      [Xe.kinds[u]]: u !== Ps.primary,
      [Xe.sizes[d]]: d !== Ms.lg,
      [Xe.withIcon.only]: l
    },
    s
  ), v = () => {
    if (!o)
      return null;
    const f = S({
      [Xe.withIcon[c]]: !l
    });
    if (A.string(o))
      return /* @__PURE__ */ i(mt, { name: o, className: f });
    const w = S(f, o.className);
    return /* @__PURE__ */ i(mt, { ...o, className: w });
  };
  return /* @__PURE__ */ L("button", { ...h, className: _, disabled: m, ref: p, children: [
    c === xt.start && v(),
    r,
    c === xt.end && v()
  ] });
});
gt.displayName = "DDSButton";
const zt = {
  base: "dds__card",
  actionContainer: "dds__card__footer",
  actionItem: "dds__card__footer__item",
  body: "dds__card__body",
  header: "dds__card__header",
  headerIcon: "dds__card__header__icon",
  content: "dds__card__content",
  title: "dds__card__header__title",
  subtitle: "dds__card__header__subtitle",
  media: "dds__card__media",
  mediaItem: "dds__card__media__item",
  icon: "dds__icon",
  headTopIcon: "dds__card__header--top-icon",
  headerText: "dds__card__header__text"
}, Ol = he(
  (e, t) => {
    const { children: n, className: r, media: s, ...a } = e, o = E(null);
    _e(t, () => ({
      default: o.current
    }));
    const l = S(zt.base, r);
    return /* @__PURE__ */ L("div", { ...a, className: l, ref: o, children: [
      s && /* @__PURE__ */ i("div", { className: zt.media, children: s }),
      /* @__PURE__ */ i("div", { className: zt.content, children: n })
    ] });
  }
);
Ol.displayName = "DDSCard";
const Al = (e) => {
  const { children: t, className: n, ...r } = e, s = S(zt.body, n);
  return /* @__PURE__ */ i("div", { ...r, className: s, children: t });
};
Al.displayName = "DDSCardBody";
const Hl = (e) => {
  const { children: t, className: n, ...r } = e, s = S(zt.actionContainer, n);
  return /* @__PURE__ */ i("div", { ...r, className: s, children: t });
};
Hl.displayName = "DDSCardFooter";
const Kl = (e) => {
  const { children: t, className: n, icon: r, iconPlacement: s, ...a } = e, o = S(
    zt.header,
    {
      [zt.headTopIcon]: s === "top"
    },
    n
  );
  return /* @__PURE__ */ L("div", { ...a, className: o, children: [
    Yt({ icon: r, className: zt.headerIcon }),
    /* @__PURE__ */ i("span", { className: zt.headerText, children: t })
  ] });
};
Kl.displayName = "DDSCardHeader";
const Vl = (e) => {
  const { children: t, className: n, ...r } = e, s = S(zt.subtitle, n);
  return /* @__PURE__ */ i("span", { ...r, className: s, children: t });
};
Vl.displayName = "DDSCardSubtitle";
const Wl = (e) => {
  const { children: t, className: n, headingLevel: r = "h5", ...s } = e, a = r, o = S(zt.title, n);
  return /* @__PURE__ */ i(a, { ...s, className: o, children: t });
};
Wl.displayName = "DDSCardTitle";
const Ul = (e) => A.object(e) && e.$$typeof === Symbol.for("react.portal"), se = (e) => A.string(e) || A.number(e) || A.boolean(e) || cl(e) || A.array(e) || Ul(e) || A.undefined(e) || A.null(e), Dn = () => null, jl = {
  base: "dds__error-message"
}, ql = {
  base: "dds__error-text",
  icon: "dds__error-text__icon"
}, fn = (e = {}) => Ze({ ...e, path: '<path d="M15 21L15 7H17V21H15Z"/><path d="M15 23V25H17V23H15Z"/><path d="M0 16C0 7.16344 7.16344 0 16 0C24.8366 0 32 7.16344 32 16C32 24.8366 24.8366 32 16 32C7.16344 32 0 24.8366 0 16ZM16 2C8.26801 2 2 8.26801 2 16C2 23.732 8.26801 30 16 30C23.732 30 30 23.732 30 16C30 8.26801 23.732 2 16 2Z"/>' }), Bt = (e) => {
  const { children: t, className: n, hasIcon: r, ...s } = e, a = S(jl.base, n);
  return /* @__PURE__ */ L("div", { ...s, className: a, "aria-live": "polite", children: [
    (() => {
      if (!r)
        return null;
      const l = S(xe.base, ql.icon);
      return /* @__PURE__ */ i(
        "svg",
        {
          className: l,
          viewBox: "0 0 32 32",
          "aria-hidden": "true",
          focusable: "false",
          dangerouslySetInnerHTML: { __html: fn({ pathOnly: !0 }) }
        }
      );
    })(),
    /* @__PURE__ */ i("div", { children: t })
  ] });
}, Ra = "Checkbox", St = {
  base: "dds__checkbox",
  label: "dds__checkbox__label",
  input: "dds__checkbox__input",
  span: "dds__checkbox__span",
  size: {
    lg: "",
    sm: "dds__checkbox--sm"
  },
  fieldsetInline: "dds__fieldset--inline",
  isInvalid: "dds__is--invalid",
  errorText: "dds__invalid-feedback",
  errorIcon: "dds__checkbox__error-text",
  fieldset: "dds__fieldset",
  fieldsetSize: {
    lg: "",
    sm: "dds__fieldset--sm"
  },
  group: "dds__checkbox-group",
  visualIndicator: "dds__visual-indicator"
}, Ls = {
  sm: "sm",
  lg: "lg"
}, Hr = {
  horizontal: "horizontal",
  vertical: "vertical"
}, Od = he((e, t) => {
  const {
    alignment: n = Hr.vertical,
    children: r,
    className: s,
    errorMessage: a,
    id: o,
    inactive: l = !1,
    legend: c,
    size: m = Ls.lg,
    visualIndicator: u,
    ...d
  } = e, h = E(null), p = Pe(Ra), y = E(Me()).current, _ = o || `${p}-fieldset-${y}`, v = `${p}-legend-${y}`, f = a ? `${p}-error-${y}` : void 0;
  _e(t, () => ({
    default: h.current
  }));
  const w = S(
    St.fieldset,
    St.group,
    {
      [St.fieldsetInline]: n !== Hr.vertical,
      [St.fieldsetSize[m]]: m !== Ls.lg,
      [St.isInvalid]: !!a,
      [St.visualIndicator]: !!u
    },
    s
  );
  return /* @__PURE__ */ L(
    "fieldset",
    {
      ...d,
      "aria-describedby": f,
      "aria-invalid": !!a,
      className: w,
      disabled: l,
      id: _,
      ref: h,
      children: [
        c && /* @__PURE__ */ i("legend", { id: v, children: c }),
        r,
        (() => {
          if (!a)
            return null;
          const C = se(a) ? { children: a } : a;
          return /* @__PURE__ */ i(Bt, { id: f, hasIcon: !0, ...C });
        })()
      ]
    }
  );
}), Ts = {
  base: "dds__label",
  sizes: {
    sm: "dds__label--sm",
    lg: ""
  },
  required: "dds__label--required"
}, Tt = (e) => {
  const { className: t, visualIndicator: n, children: r, size: s, ...a } = e, o = S(
    Ts.base,
    {
      [Ts.required]: n,
      [Ts.sizes.sm]: s === "sm"
    },
    t
  );
  return /* @__PURE__ */ i("label", { ...a, className: o, children: r });
}, xr = he((e, t) => {
  const {
    className: n,
    errorMessage: r,
    inactive: s = !1,
    required: a = !1,
    indeterminate: o = !1,
    label: l,
    size: c = Ls.lg,
    ...m
  } = e, u = E(null), d = Pe(Ra), h = E(Me()).current, p = e.id || `${d}-${h}`, y = `${d}-wrapper-${h}`, _ = `${d}-label-${h}`, v = r ? `${d}-error-${h}` : void 0, f = () => {
    if (!r)
      return null;
    const x = se(r) ? { children: r } : r;
    return /* @__PURE__ */ i(Bt, { id: v, hasIcon: !0, ...x });
  }, w = (x) => {
    x.detail > 1 && x.preventDefault(), !se(l) && l.onMouseDown && l.onMouseDown(x);
  }, D = se(l) ? { children: l } : l, C = S(
    St.base,
    {
      [St.size[c]]: c != Ls.lg,
      [St.isInvalid]: r
    },
    n
  );
  return _e(t, () => ({
    checkbox: u.current,
    default: u.current
  })), Q(() => {
    u.current.indeterminate = o;
  }, [u, o]), /* @__PURE__ */ L("div", { id: y, className: C, children: [
    /* @__PURE__ */ L(
      Tt,
      {
        ...D,
        id: _,
        className: St.label,
        htmlFor: p,
        onMouseDown: w,
        children: [
          /* @__PURE__ */ i(
            "input",
            {
              ...m,
              "aria-checked": o ? "mixed" : void 0,
              "aria-describedby": v,
              "aria-disabled": s ? !0 : void 0,
              "aria-invalid": r ? "true" : void 0,
              "aria-required": a,
              className: St.input,
              disabled: s,
              id: p,
              ref: u,
              type: "checkbox"
            }
          ),
          /* @__PURE__ */ i("span", { className: St.span, children: D.children && /* @__PURE__ */ i("div", { children: D.children }) })
        ]
      }
    ),
    /* @__PURE__ */ i("div", { "aria-live": "polite", children: f() })
  ] });
});
xr.displayName = "DDSCheckbox";
const za = ct(
  null
), Nn = () => {
  const e = dt(za);
  if (!e)
    throw new Error(
      "useDatePickerCalenderContext must be used within a DDSDatePickerCalendarContext.Provider"
    );
  return e;
}, Ba = ct(null), Sr = () => {
  const e = dt(Ba);
  if (!e)
    throw new Error("useDatePickerContext must be used within a DDSDatePickerContext.Provider");
  return e;
}, Oa = (e) => new Date(e.getFullYear(), e.getMonth(), 1), Yl = (e) => new Date(e.getFullYear(), e.getMonth() + 1, 0).getDate(), vt = {
  year: "year",
  month: "month",
  day: "day"
}, Gl = /[ !@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/g, Wn = (e) => [e.getFullYear(), e.getMonth(), e.getDate()], An = (e, t, n = vt.day) => {
  if (!A.date(e) || !A.date(t))
    return !1;
  const [r, s, a] = Wn(e), [o, l, c] = Wn(t);
  return n === vt.year ? r > o : n === vt.month ? r > o || r >= o && s > l : n === vt.day ? r > o || r >= o && s > l || r >= o && s >= l && a > c : (fe.error("Invalid precision"), !1);
}, pn = (e, t, n = vt.day) => {
  if (!A.date(e) || !A.date(t))
    return !1;
  const [r, s, a] = Wn(e), [o, l, c] = Wn(t);
  return n === vt.year ? r === o : n === vt.month ? r === o && s === l : n === vt.day ? r === o && s === l && a === c : (fe.error("Invalid precision"), !1);
}, xn = (e, t, n = vt.day) => pn(e, t, n) || An(e, t, n), Hn = (e, t, n = vt.day) => {
  if (!A.date(e) || !A.date(t))
    return !1;
  const [r, s, a] = Wn(e), [o, l, c] = Wn(t);
  return n === vt.year ? r < o : n === vt.month ? r < o || r === o && s < l : n === vt.day ? r < o || r <= o && s < l || r <= o && s <= l && a < c : (fe.error("Invalid precision"), !1);
}, Kn = (e, t, n = vt.day) => pn(e, t, n) || Hn(e, t, n), He = {
  endDate: /* @__PURE__ */ new Date(2100, 11, 31),
  format: "m/d/yyyy",
  inactiveDates: [],
  locale: "en-US",
  startDate: /* @__PURE__ */ new Date(1900, 0, 1),
  selectedDate: void 0,
  displayTodayButton: !0,
  weekStart: "sun",
  localization: {
    cancelLabel: "Cancel",
    confirmLabel: "Confirm",
    todayLabel: "Today",
    srCalendarLabel: "Choose date",
    srKeyboardControlInstructions: "Use arrow keys to navigate dates.",
    srMonthLabel: "Month",
    srNextLabel: "Next month",
    srPrevLabel: "Previous month",
    srTodayCellLabel: "Today's date",
    srYearLabel: "Year",
    /** @deprecated use srMonthLabel instead */
    monthSrLabel: "Month",
    /** @deprecated use srNextLabel instead */
    nextSrLabel: "Next month",
    /** @deprecated use srPrevLabel instead */
    prevSrLabel: "Previous month",
    /** @deprecated use srYearLabel instead */
    yearSrLabel: "Year"
  },
  // Default callbacks
  onCancelClick: () => {
  },
  onConfirmClick: () => {
  },
  onSelectDate: () => {
  }
}, qe = {
  calendar: {
    base: "dds__calendar",
    isPressing: "dds__calendar--is-pressing"
  },
  header: "dds__calendar__header",
  headerDisplay: "dds__calendar__header-display",
  headerPolite: "dds__calendar__header-polite",
  monthSelect: "dds__calendar__month-select",
  yearSelect: "dds__calendar__year-select",
  prevButton: "dds__calendar__prev-button",
  nextButton: "dds__calendar__next-button",
  body: "dds__calendar__body",
  grid: {
    head: "dds__calendar__grid-head",
    body: "dds__calendar__grid-body",
    row: "dds__calendar__grid-row"
  },
  weekDay: "dds__calendar__week-day",
  day: {
    base: "dds__calendar__day",
    inactive: "dds__calendar__day--inactive",
    outMonth: "dds__calendar__day--out-month",
    today: "dds__calendar__day--today",
    selected: "dds__calendar__day--selected",
    focusable: "dds__calendar__day--focusable"
  },
  footer: "dds__calendar__footer",
  today: {
    base: "dds__calendar__today",
    inactive: "dds__calendar__today--inactive"
  },
  cancel: "dds__calendar__cancel",
  confirm: "dds__calendar__confirm"
}, Zl = 42, Ir = {
  sun: "sun",
  mon: "mon",
  sat: "sat"
}, Xl = {
  sun: 0,
  mon: 1,
  tue: 2,
  wed: 3,
  thu: 4,
  fri: 5,
  sat: 6
}, Aa = Xl, Vn = (e, t, n, r) => A.date(e) && xn(e, t) && Kn(e, n) && !ei(r).has(Ha(e)), kr = (e) => Object.keys(Aa).findIndex((t) => t === e), Nr = (e, t) => {
  const r = new Date(Oa(e)).getDay();
  return t === r ? 0 : t < r ? r - t : Math.abs(t - r - 7);
}, Jl = (e, t) => Nr(e, t) + (Yl(e) - 1), Tr = (e, t) => {
  const n = new Date(Oa(e));
  return n.setDate(
    n.getDate() - Nr(e, t)
  ), n;
}, Ql = (e, t) => {
  const n = new Date(Tr(e, t));
  return n.setDate(n.getDate() + 41), n;
}, ns = (e, t, n) => Hn(e, Tr(t, n)) || An(e, Ql(t, n)), Ha = (e) => {
  if (!A.date(e))
    throw new Error("Invalid date");
  return `${e.getFullYear()}${e.getMonth()}${e.getDate()}`;
}, ei = (e) => {
  const t = /* @__PURE__ */ new Map();
  return e.forEach((n) => {
    t.set(Ha(n), n);
  }), t;
}, ss = "DatePicker", tt = /* @__PURE__ */ Object.freeze(
  /* @__PURE__ */ je(
    {
      predictiveParser: !0,
      closeOnScroll: !0,
      inactive: !1,
      localization: {
        /** @deprecated use srCalendarButtonLabel instead */
        calendarButtonSrLabel: void 0,
        srCalendarButtonLabel: "Open calendar",
        /** @deprecated use invalid instead */
        invalidDateErrorMessage: "Invalid date",
        invalid: "Invalid date",
        /** @deprecated use unavailable instead */
        unavailableDateErrorMessage: "Unavailable date",
        unavailable: "Unavailable date",
        /** @deprecated use srDateParserLabel instead */
        dateParserSrLabel: "Date set to {formattedDate}",
        srDateParserLabel: "Date set to {formattedDate}",
        dateParserLetterError: "The date can't contain letters, please use the format {format}",
        dateParserInvalidLengthErrorMessage: "The minimum length of the date in the format {format} is {length}",
        dateParserPredictiveParserErrorMessage: "Please provide a value with 1 character for the month and day, and 4 for the year. It will be parsed into the {format}.",
        dateParserNoSeparatorErrorMessage: "Please use a separator between the date parts, example: {format}",
        dateParserInvalidMonthErrorMessage: "Month out of range. Use a month between 1 and 12",
        dateParserInvalidDayErrorMessage: "Day out of range. Use 1-31, 1-30, or 1-29 for Feb in leap years"
      },
      /** @deprecated use localization.calendarButtonSrLabel instead*/
      calendarButtonSrLabel: void 0,
      /** @deprecated use localization.invalidDateErrorMessage instead*/
      invalidDateErrorMessage: void 0,
      /** @deprecated use localization.unavailableDateErrorMessage instead*/
      unavailableDateErrorMessage: void 0,
      /** @deprecated use localization.dateParserSrLabel instead*/
      dateParserSrLabel: void 0
    },
    He
  )
), ti = {
  base: "dds__date-picker",
  invalid: "dds__date-picker--invalid",
  size: {
    lg: "",
    sm: "dds__date-picker--sm"
  },
  label: "dds__date-picker__label",
  calendarButton: "dds__date-picker__calendar-button",
  calendarButtonIcon: "dds__date-picker__calendar-button__icon",
  wrapper: "dds__date-picker__wrapper",
  control: "dds__date-picker__input",
  validationIcon: "dds__date-picker__validation-icon",
  invalidFeedback: "dds__date-picker__invalid-feedback",
  helperText: "dds__date-picker__helper",
  popup: {
    base: "dds__date-picker__popup",
    positioning: "dds__date-picker__popup--positioning",
    visible: "dds__date-picker__popup--visible",
    hidden: "dds__date-picker__popup--hidden"
  }
}, ni = {
  sm: "sm",
  lg: "lg"
}, lt = {
  ...ti,
  srOnly: "dds__date-picker--sr-only"
}, si = {
  cancelLabel: He.localization.cancelLabel,
  confirmLabel: He.localization.confirmLabel,
  dateParserInvalidDayErrorMessage: tt.localization.dateParserInvalidDayErrorMessage,
  dateParserInvalidLengthErrorMessage: tt.localization.dateParserInvalidLengthErrorMessage,
  dateParserInvalidMonthErrorMessage: tt.localization.dateParserInvalidMonthErrorMessage,
  dateParserLetterError: tt.localization.dateParserLetterError,
  dateParserNoSeparatorErrorMessage: tt.localization.dateParserNoSeparatorErrorMessage,
  dateParserPredictiveParserErrorMessage: tt.localization.dateParserPredictiveParserErrorMessage,
  /**
   * NOTE: core have invalidDateErrorMessage deprecated for some reason
   * In core this variable is called unavailable and this names don't have any context
   * We rather sticking with the ErrorMessage suffix to match with other error messages we have in the component
   */
  invalidDateErrorMessage: tt.localization.invalidDateErrorMessage,
  srCalendarButtonLabel: tt.localization.srCalendarButtonLabel,
  srCalendarLabel: He.localization.srCalendarLabel,
  srDateParserLabel: tt.localization.srDateParserLabel,
  srKeyboardControlInstructions: He.localization.srKeyboardControlInstructions,
  srMonthLabel: He.localization.srMonthLabel,
  srNextLabel: He.localization.srNextLabel,
  srPrevLabel: He.localization.srPrevLabel,
  srYearLabel: He.localization.srYearLabel,
  srTodayCellLabel: He.localization.srTodayCellLabel,
  todayLabel: He.localization.todayLabel,
  /**
   * NOTE: core have unavailableDateErrorMessage deprecated for some reason
   * In core this variable is called unavailable and this names don't have any context
   * We rather sticking with the ErrorMessage suffix to match with other error messages we have in the component
   */
  unavailableDateErrorMessage: tt.localization.unavailableDateErrorMessage
}, Ka = (e) => {
  const {
    date: t,
    endDate: n = He.endDate,
    inactiveDates: r = [],
    localization: s,
    slotIndex: a,
    startDate: o = He.startDate,
    weekStart: l = Ir.sun
  } = e, c = E(null), { close: m, isOpen: u, isPositioned: d, selectedDate: h, setSelectedDate: p } = Sr(), {
    currentDate: y,
    focusedDate: _,
    preventDayFocus: v,
    setCurrentDate: f,
    setFocusedDate: w,
    setPreventDayFocus: D
  } = Nn(), C = () => {
    const F = new Date(new Date(y).setMonth(y.getMonth() - 1));
    f(F), w(F);
  }, x = () => {
    const F = new Date(new Date(y).setMonth(y.getMonth() + 1));
    f(F), w(F);
  }, b = (F) => {
    if (F.shiftKey && ["PageUp", "PageDown"].includes(F.key)) {
      F.preventDefault();
      let R = 0;
      F.key === "PageUp" && R++, F.key === "PageDown" && R--;
      const B = new Date(_);
      B.setFullYear(_.getFullYear() - R), ns(B, y, N) && An(B, o) && Hn(B, n) ? (f(B), w(B)) : ns(B, y, N) && Kn(B, o) ? (f(o), w(o)) : ns(B, y, N) && xn(B, n) && (f(n), w(n));
    }
    if (!F.shiftKey && F.key === "PageUp" && (F.preventDefault(), An(_, o, "month") && C()), !F.shiftKey && F.key === "PageDown" && (F.preventDefault(), Hn(_, n, "month") && x()), ["End", "Home", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(F.key)) {
      F.preventDefault();
      let R = 0;
      F.key === "End" && (R = +(6 - _.getDay())), F.key === "Home" && (R = -_.getDay()), F.key === "ArrowLeft" && (R = -1), F.key === "ArrowUp" && (R = -7), F.key === "ArrowRight" && (R = 1), F.key === "ArrowDown" && (R = 7);
      const B = new Date(_);
      B.setDate(_.getDate() + R), ns(B, y, N) && An(B, o) && Hn(B, n) ? (f(B), w(B)) : ns(B, y, N) || w(B);
    }
    if (F.key === "Enter" || F.key === " ") {
      if (F.preventDefault(), G)
        return;
      p(t), m(!0);
    }
  }, g = () => {
    G || (p(t), m(!0));
  }, N = kr(l), $ = Nr(y, N), T = Jl(y, N), I = pn(t, h), k = pn(t, _), P = pn(t, /* @__PURE__ */ new Date()), K = a < $ || a > T, G = !Vn(t, o, n, r), z = S(qe.day.base, {
    [qe.day.selected]: I,
    [qe.day.focusable]: k,
    [qe.day.today]: P,
    [qe.day.outMonth]: K,
    [qe.day.inactive]: G
  });
  return Q(() => {
    var F;
    !u || !d || (v && D(!1), v === !1 && k && ((F = c.current) == null || F.focus()));
  }, [k, u, d]), /* @__PURE__ */ L(
    "div",
    {
      "aria-selected": I,
      "aria-disabled": G,
      className: z,
      onClick: g,
      onKeyDown: b,
      ref: c,
      role: "cell",
      tabIndex: k ? 0 : -1,
      children: [
        t.getDate(),
        P && /* @__PURE__ */ i("span", { className: lt.srOnly, children: s.srTodayCellLabel })
      ]
    }
  );
};
Ka.displayName = "DDSDatePickerCalendarDay";
const Es = (e, t, n) => {
  try {
    return new Date(e).toLocaleDateString(t, n);
  } catch {
    return new Date(e).toLocaleDateString("en-US", n);
  }
}, Va = (e) => {
  const { locale: t = He.locale, weekStart: n = Ir.sun } = e, r = E(Me().toString()).current, s = kr(n);
  let a = Object.keys(Aa);
  if (s > 0) {
    const c = a.slice(0, s);
    a = a.slice(s, a.length).concat(c);
  }
  const o = /* @__PURE__ */ new Date();
  o.setDate(o.getDate() + (s - o.getDay()));
  const l = [];
  return a.forEach(() => {
    const c = Es(o, t, {
      weekday: "short"
    }), m = Es(o, t, {
      weekday: "long"
    });
    l.push(
      /* @__PURE__ */ i(
        "div",
        {
          "aria-label": m,
          className: qe.weekDay,
          role: "columnheader",
          children: c
        },
        `week-day-${c}-${r}`
      )
    ), o.setDate(o.getDate() + 1);
  }), l;
};
Va.displayName = "DDSDatePickerCalendarWeekDays";
const Wa = (e) => {
  const { weekStart: t = Ir.sun } = e, n = E(Me().toString()).current, { currentDate: r } = Nn(), s = () => {
    const a = [], l = Math.floor(Zl / 7), c = kr(t), m = new Date(Tr(r, c));
    for (let u = 0; u < l; u++) {
      const d = [];
      for (let h = 0; h < 7; h++) {
        const p = u * 7 + h;
        d.push(
          /* @__PURE__ */ cs(
            Ka,
            {
              ...e,
              key: `day-${p}-${n}`,
              date: new Date(m),
              slotIndex: p
            }
          )
        ), m.setDate(m.getDate() + 1);
      }
      a.push(
        /* @__PURE__ */ i(
          "div",
          {
            className: qe.grid.row,
            role: "row",
            children: d
          },
          `row-${u}-${n}`
        )
      );
    }
    return a;
  };
  return /* @__PURE__ */ L("div", { className: qe.body, role: "grid", children: [
    /* @__PURE__ */ i("div", { className: qe.grid.head, role: "rowgroup", children: /* @__PURE__ */ i("div", { className: qe.grid.row, role: "row", children: /* @__PURE__ */ i(Va, { ...e }) }) }),
    /* @__PURE__ */ i("div", { className: qe.grid.body, role: "rowgroup", children: s() })
  ] });
};
Wa.displayName = "DDSDatePickerCalendarBody";
const Ua = (e) => {
  const {
    displayTodayButton: t = !0,
    endDate: n = He.endDate,
    inactiveDates: r = [],
    localization: s,
    startDate: a = He.startDate
  } = e, { close: o, setSelectedDate: l } = Sr(), { focusedDate: c } = Nn(), m = () => o(!0), u = () => {
    const y = /* @__PURE__ */ new Date();
    h || (l(y), o(!0));
  }, d = () => {
    p || (l(c), o(!0));
  }, h = !Vn(c, a, n, r), p = !Vn(c, a, n, r);
  return /* @__PURE__ */ L("div", { className: qe.footer, children: [
    t && /* @__PURE__ */ i(
      gt,
      {
        "aria-disabled": h,
        className: qe.today.base,
        kind: "tertiary",
        size: "sm",
        onClick: u,
        type: "button",
        children: s == null ? void 0 : s.todayLabel
      }
    ),
    /* @__PURE__ */ i(
      gt,
      {
        className: qe.cancel,
        kind: "secondary",
        size: "sm",
        onClick: m,
        type: "button",
        children: s == null ? void 0 : s.cancelLabel
      }
    ),
    /* @__PURE__ */ i(
      gt,
      {
        className: qe.confirm,
        size: "sm",
        onClick: d,
        type: "button",
        children: s == null ? void 0 : s.confirmLabel
      }
    )
  ] });
};
Ua.displayName = "DDSDatePickerCalendarFooter";
const $r = (e = {}) => Ze({ ...e, path: '<path d="M8.76 0l-1.52 1.52 14.48 14.48-14.48 14.48 1.52 1.52 16-16z"/>' }), ja = (e) => {
  const {
    endDate: t = He.endDate,
    localization: n,
    startDate: r = He.startDate
  } = e, { currentDate: s, focusedDate: a, setCurrentDate: o, setFocusedDate: l, setPreventDayFocus: c } = Nn(), m = () => {
    const d = new Date(new Date(a).setMonth(a.getMonth() - 1));
    o(d), l(d), c(!0);
  }, u = () => {
    const d = new Date(new Date(a).setMonth(a.getMonth() + 1));
    o(d), l(d), c(!0);
  };
  return /* @__PURE__ */ L("div", { children: [
    /* @__PURE__ */ i(
      gt,
      {
        size: "sm",
        kind: "tertiary",
        className: qe.prevButton,
        iconOnly: !0,
        "aria-label": n == null ? void 0 : n.srPrevLabel,
        onClick: m,
        inactive: pn(s, r, "month"),
        type: "button",
        children: /* @__PURE__ */ i(
          "svg",
          {
            className: xe.base,
            viewBox: "0 0 32 32",
            "aria-hidden": "true",
            focusable: "false",
            dangerouslySetInnerHTML: { __html: bs({ pathOnly: !0 }) }
          }
        )
      }
    ),
    /* @__PURE__ */ i(
      gt,
      {
        size: "sm",
        kind: "tertiary",
        className: qe.nextButton,
        iconOnly: !0,
        "aria-label": n == null ? void 0 : n.srNextLabel,
        onClick: u,
        inactive: pn(s, t, "month"),
        type: "button",
        children: /* @__PURE__ */ i(
          "svg",
          {
            className: xe.base,
            viewBox: "0 0 32 32",
            "aria-hidden": "true",
            focusable: "false",
            dangerouslySetInnerHTML: { __html: $r({ pathOnly: !0 }) }
          }
        )
      }
    )
  ] });
};
ja.displayName = "DDSDatePickerCalendarHeader";
const dr = (e, t, n) => {
  const r = /* @__PURE__ */ new Date();
  return e && Kn(e, n) && xn(e, t) ? e : Kn(r, n) && xn(r, t) ? r : Kn(r, t) ? t : xn(r, n) ? n : t;
}, qa = (e) => {
  const {
    endDate: t = He.endDate,
    locale: n = He.locale,
    localization: r,
    startDate: s = He.startDate
  } = e, a = E(Me().toString()).current, { currentDate: o, setCurrentDate: l, setFocusedDate: c, setPreventDayFocus: m } = Nn(), u = (p) => {
    const y = p.target, _ = new Date(new Date(o).setMonth(Number(y.value)));
    l(_), c(_), m(!0);
  }, d = [], h = dr(o, s, t);
  for (let p = 0; p <= 11; p++) {
    const y = new Date(h.getFullYear(), p, 1);
    if (xn(y, s, "month") && Kn(y, t, "month")) {
      const _ = y.getMonth(), v = Es(y, n, { month: "long" });
      d.push(
        /* @__PURE__ */ i("option", { value: _, children: v }, `month-selector-${_}-${a}`)
      );
    }
  }
  return /* @__PURE__ */ i(
    "select",
    {
      "aria-label": r == null ? void 0 : r.srMonthLabel,
      className: qe.monthSelect,
      value: o.getMonth().toString(),
      onChange: u,
      disabled: d.length <= 1,
      children: d
    }
  );
};
qa.displayName = "DDSDatePickerCalendarMonthSelector";
const Ya = (e) => {
  const {
    endDate: t = He.endDate,
    localization: n,
    startDate: r = He.startDate
  } = e, s = E(Me().toString()).current, { currentDate: a, setCurrentDate: o, setFocusedDate: l, setPreventDayFocus: c } = Nn(), m = (d) => {
    const h = d.target, p = new Date(a);
    p.setFullYear(Number(h.value)), Hn(p, r) ? (o(r), l(r)) : An(p, t) ? (o(t), l(t)) : (o(p), l(p)), c(!0);
  }, u = [];
  for (let d = r.getFullYear(); d <= t.getFullYear(); d++)
    u.push(
      /* @__PURE__ */ i("option", { value: d, children: d }, `month-selector-${d}-${s}`)
    );
  return /* @__PURE__ */ i(
    "select",
    {
      "aria-label": n == null ? void 0 : n.srYearLabel,
      className: qe.yearSelect,
      value: a.getFullYear().toString(),
      onChange: m,
      disabled: u.length <= 1,
      children: u
    }
  );
};
Ya.displayName = "DDSDatePickerCalendarYearSelector";
const Ga = (e) => {
  const { locale: t = He.locale } = e, { currentDate: n } = Nn(), r = Es(n, t, { month: "long" });
  return /* @__PURE__ */ L("div", { className: qe.header, children: [
    /* @__PURE__ */ L(
      "div",
      {
        className: lt.srOnly,
        "aria-live": "polite",
        "aria-atomic": "true",
        children: [
          r,
          " ",
          n.getFullYear()
        ]
      }
    ),
    /* @__PURE__ */ L("div", { className: qe.headerDisplay, children: [
      /* @__PURE__ */ i(qa, { ...e }),
      /* @__PURE__ */ i(Ya, { ...e })
    ] }),
    /* @__PURE__ */ i(ja, { ...e })
  ] });
};
Ga.displayName = "DDSDatePickerCalendarHeader";
const ri = (e, t, ...n) => {
  if (A.function(e))
    return e({ ...t, children: n });
  const r = e === "svg" ? document.createElementNS("http://www.w3.org/2000/svg", e) : document.createElement(e);
  if (A.object(t))
    for (const a in t)
      switch (a) {
        case "class":
        case "className":
          e === "svg" ? r.setAttribute("class", t[a]) : r.className = t[a];
          break;
        case "html":
          r.innerHTML = t[a];
          break;
        case "text":
          r.textContent = t[a];
          break;
        case "key":
          r.removeAttribute("key");
          break;
        case "disabled":
        case "readOnly":
        case "required":
          t[a] === !0 && r.setAttribute(a, t[a]);
          break;
        case "children":
          s(t.children);
          break;
        case "htmlFor":
          r.setAttribute("for", t[a]);
          break;
        case "tabIndex":
          !A.null(t[a]) && r.setAttribute("tabindex", `${t[a]}`);
          break;
        case "value":
          r.value = t[a];
          break;
        default:
          a.startsWith("on") && A.function(t[a]) ? r.addEventListener(
            a.replace(/^on/, "").toLowerCase(),
            t[a]
          ) : a === "xlinkHref" ? r.setAttribute("xlink:href", t[a]) : !A.emptyString(t[a]) && !A.null(t[a]) && r.setAttribute(a, t[a]);
      }
  function s(a) {
    if (A.string(a)) {
      r.innerHTML += a;
      return;
    }
    if (A.htmlElement(a)) {
      r.appendChild(a);
      return;
    }
    if (A.array(a)) {
      a.forEach(s);
      return;
    }
  }
  return n.forEach(s), r.toString = function() {
    return this.outerHTML;
  }, r;
}, Za = (e) => {
  const t = [
    "*:not([aria-expanded='false']) button:not([disabled]):not([tabindex='-1'])",
    "*:not([aria-expanded='false']) a[href]:not([tabindex='-1'])",
    "*:not([aria-expanded='false']) area[href]:not([tabindex='-1'])",
    "*:not([aria-expanded='false']) [tabindex]:not([disabled]):not([tabindex='-1'])",
    "*:not([aria-expanded='false']) [role='link']:not([disabled]):not([tabindex='-1'])",
    "*:not([aria-expanded='false']) [role='button']:not([disabled]):not([tabindex='-1'])",
    "*:not([aria-expanded='false']) input:not([disabled]):not([tabindex='-1'])",
    "*:not([aria-expanded='false']) select:not([disabled]):not([tabindex='-1'])",
    "*:not([aria-expanded='false']) textarea:not([disabled]):not([tabindex='-1'])",
    "*:not([aria-expanded='false']) *:not([aria-expanded='false']) > .dds__accordion-card-body > ul > [tabindex='0']"
  ].join(", ");
  return Array.from(e.querySelectorAll(t)).filter(ai).filter(oi).filter(li);
}, ai = (e) => {
  for (; e && e !== document; e = e.parentElement)
    if (e.parentElement) {
      if (e.parentElement.classList.contains("dds__collapse") && e.parentElement.getAttribute("aria-expanded") === "false" || e.parentElement.classList.contains($e + "d-none"))
        return !1;
    } else
      return e;
}, oi = (e) => window.getComputedStyle(e).display !== "none", li = (e) => !e.hasAttribute("data-focus"), Ft = {
  fallback: "fallback",
  start: "start",
  end: "end"
}, ii = (e, t) => (n) => {
  const r = Za(e);
  !e.contains(n.relatedTarget) && r.length > 0 ? r[0].focus && r[0].focus() : r.length > 0 ? r[r.length - 1].focus && r[r.length - 1].focus() : r.length === 0 && t && t.focus();
}, ci = (e, t) => (n) => {
  const r = Za(e);
  !e.contains(n.relatedTarget) && r.length > 0 ? r[r.length - 1].focus && r[r.length - 1].focus() : r.length > 0 ? r[0].focus && r[0].focus() : r.length === 0 && t && t.focus();
}, di = ({ fallbackElement: e, startElement: t, endElement: n, startEvent: r, endEvent: s }) => {
  t.removeEventListener("focus", r), n.removeEventListener("focus", s), e.remove(), t.remove(), n.remove();
}, Gs = ({ type: e }) => A.neq(e)(Ft.fallback) && A.neq(e)(Ft.start) && A.neq(e)(Ft.end) ? (fe.error(
  `createFocusTrapNode type must be one of: 
            ${Ft.fallback}, ${Ft.start} or ${Ft.end}, but received: ${e}`
), !1) : ri("span", {
  "data-focus": e,
  tabindex: e === Ft.start || e === Ft.end ? "0" : "-1"
}), ui = ({ element: e, fallbackElement: t, startElement: n, endElement: r }) => {
  if (!A.htmlElement(e))
    return fe.error("addFocusTrap expect element to be a htmlElement"), !1;
  if (!A.htmlElement(t))
    return fe.error("addFocusTrap expect fallbackElement to be a htmlElement"), !1;
  if (!A.htmlElement(n))
    return fe.error("addFocusTrap expect startElement to be a htmlElement"), !1;
  if (!A.htmlElement(r))
    return fe.error("addFocusTrap expect endElement to be a htmlElement"), !1;
  const s = ii(e, t), a = ci(e, t);
  return n.addEventListener("focus", s), r.addEventListener("focus", a), {
    dispose: () => di({ fallbackElement: t, startElement: n, endElement: r, startEvent: s, endEvent: a })
  };
}, jn = (e) => {
  if (!A.htmlElement(e))
    return fe.error("buildFocusTrap expect a htmlElement"), !1;
  const t = Gs({ type: Ft.fallback }), n = Gs({ type: Ft.start }), r = Gs({ type: Ft.end });
  return e.insertAdjacentElement("afterbegin", t), e.insertAdjacentElement("afterbegin", n), e.insertAdjacentElement("beforeend", r), ui({ element: e, fallbackElement: t, startElement: n, endElement: r });
}, Xa = (e) => {
  const {
    endDate: t = He.endDate,
    localization: n,
    startDate: r = He.startDate
  } = e, { selectedDate: s, isOpen: a } = Sr(), [o, l] = U(
    dr(s, r, t)
  ), [c, m] = U(""), [u, d] = U(o), [h, p] = U(!1), y = E(null), _ = E(null), v = E(null);
  Q(() => (v.current = jn(_.current), () => v.current && v.current.dispose()), []), Q(() => {
    a ? (y.current && clearTimeout(y.current), y.current = setTimeout(() => {
      m(n.srKeyboardControlInstructions);
    }, 300)) : m("");
  }, [a, n.srKeyboardControlInstructions]), Q(() => {
    const w = dr(s, r, t);
    d(w), l(w);
  }, [s, r, t]);
  const f = ve(
    () => ({
      currentDate: u,
      focusedDate: o,
      preventDayFocus: h,
      setCurrentDate: d,
      setFocusedDate: l,
      setPreventDayFocus: p,
      setSrKeyboardInstructions: m
    }),
    [
      u,
      o,
      h,
      d,
      l,
      p,
      m
    ]
  );
  return /* @__PURE__ */ L(za.Provider, { value: f, children: [
    /* @__PURE__ */ L("div", { className: qe.calendar.base, ref: _, children: [
      /* @__PURE__ */ i(Ga, { ...e }),
      /* @__PURE__ */ i(Wa, { ...e }),
      /* @__PURE__ */ i(Ua, { ...e })
    ] }),
    /* @__PURE__ */ i("div", { className: lt.srOnly, "aria-live": "polite", children: c })
  ] });
};
Xa.displayName = "DDSDatePickerCalendar";
function rt(e, t = [], n = "") {
  const r = ve(
    () => n ? `${n}-${Me().toString()}` : Me().toString(),
    [n]
  ), s = ve(() => e || r, [r, e]);
  return {
    id: s,
    ...t.reduce((a, o) => ({
      ...a,
      [o.key]: `${s}-${o.id}`
    }), {})
  };
}
const ke = (e) => A.object(e) && e.children !== "" || A.string(e) && e !== "", mi = {
  base: "dds__helper-text"
}, hn = (e) => {
  const { className: t, children: n, ...r } = e, s = S(mi.base, t);
  return /* @__PURE__ */ i("small", { ...r, className: s, children: n });
}, pi = (e = {}) => Ze({ ...e, path: '<path d="M10.74 13.24h4v2.12h-4zM17.3 13.24h4v2.12h-4zM23.84 13.24h4v2.12h-4zM4.2 18.92h4v2.12h-4zM10.74 18.92h4v2.12h-4zM17.3 18.92h4v2.12h-4zM23.84 18.92h4v2.12h-4zM4.2 24.58h4v2.14h-4zM10.74 24.58h4v2.14h-4zM22.96 2.42v-2.42h-2.14v2.42h-9.76v-2.42h-2.12v2.42h-8.94v29.58h32v-29.58zM8.96 4.54v1.88h2.1v-1.88h9.76v1.88h2.14v-1.88h6.9v3.46h-27.72v-3.46zM2.14 29.86v-19.76h27.72v19.76z"></path>' }), rs = (e, t, n = "en-US") => {
  if (e === null)
    return "";
  try {
    const r = t.toUpperCase(), a = new Intl.DateTimeFormat(n, {
      year: "numeric",
      month: "2-digit",
      day: "2-digit"
    }).formatToParts(e), o = r.match(/[^MDY]+/), l = o ? o[0] : "", c = {};
    for (const d of a)
      d.type !== "literal" && (d.type === "day" && !r.includes("DD") || d.type === "month" && !r.includes("MM") ? c[d.type] = d.value.replace(/^0/, "") : c[d.type] = d.value);
    return r.split(l).map((d) => {
      if (d.includes("D"))
        return c.day;
      if (d.includes("M"))
        return c.month;
      if (d.includes("Y"))
        return c.year;
    }).join(l).replace(/\.$/, "");
  } catch (r) {
    return fe.error(r), "";
  }
}, fi = (e) => {
  const t = /[^a-zA-Z0-9 !@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/g;
  return e.replace(t, "");
}, Kr = (e) => new RegExp(Gl).test(e), hi = (e, t, n = !1) => {
  if (!A.string(e) || /[a-zA-Z]/.test(e))
    return {
      date: null,
      error: "dateParserLetterError"
    };
  if (e.trim().length === 0)
    return {
      date: null,
      error: null
    };
  if (!n && !Kr(e))
    return {
      date: null,
      error: "dateParserNoSeparatorErrorMessage"
    };
  const r = e.replace(/\s/g, ""), s = n && !Kr(r), a = fi(r), o = n ? 6 : t.length;
  if (r.length < o)
    return {
      date: null,
      error: n ? "dateParserPredictiveParserErrorMessage" : "dateParserInvalidLengthErrorMessage"
    };
  const l = t.toUpperCase(), c = l.split(/[^DMY]+/);
  let m, u, d;
  if (s) {
    const _ = l.search(/YYYY/i), v = Number(l.search(/D/i)) < Number(l.search(/M/i));
    let f;
    if (_ === 0 ? (d = a.slice(0, 4), f = a.slice(4)) : (d = a.slice(-4), f = a.slice(0, -4)), v) {
      if (f.length === 2 && (m = f.slice(0, 1), u = f.slice(1)), f.length >= 3) {
        const w = parseInt(f.slice(2)) <= 12 ? f : f.padStart(4, "0");
        m = w.slice(0, 2), u = w.slice(2);
      }
    } else if (f.length >= 2 && f.length <= 3 && (u = f.slice(0, 1), m = f.slice(1)), f.length >= 3) {
      const w = parseInt(f.slice(0, 2)) <= 12 ? f : f.padStart(4, "0");
      u = w.slice(0, 2), m = w.slice(2);
    }
  } else {
    const _ = a.split(/[^0-9]/);
    m = _[c.indexOf("D") > -1 ? c.indexOf("D") : c.indexOf("DD")], u = _[c.indexOf("M") > -1 ? c.indexOf("M") : c.indexOf("MM")], d = _[c.indexOf("YYYY")];
  }
  if (u > 12 || u < 1)
    return {
      date: null,
      error: "dateParserInvalidMonthErrorMessage"
    };
  const p = [31, d % 4 === 0 && (d % 100 !== 0 || d % 400 === 0) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  if (m < 1 || m > p[u - 1])
    return {
      date: null,
      error: "dateParserInvalidDayErrorMessage"
    };
  const y = new Date(d, u - 1, m);
  return Number.isNaN(y.getTime()) ? {
    date: null,
    error: "invalidDateErrorMessage"
  } : {
    date: y,
    error: null
  };
}, bi = he(
  (e, t) => {
    const {
      className: n,
      closeOnScroll: r = tt.closeOnScroll,
      defaultValue: s,
      endDate: a = tt.endDate,
      errorMessage: o,
      format: l = tt.format,
      // In core this comes from calendar but format is from date-picker
      helperText: c,
      id: m,
      inactive: u = !1,
      inactiveDates: d = tt.inactiveDates,
      label: h,
      locale: p = tt.locale,
      localization: y,
      onBlur: _ = () => null,
      onDateChange: v,
      onErrorChange: f = () => null,
      predictiveParser: w = tt.predictiveParser,
      required: D,
      size: C,
      startDate: x = tt.startDate,
      value: b,
      ...g
    } = e;
    delete g.displayTodayButton, delete g.weekStart, xn(x, a) && fe.warn(
      `${ss}: The "startDate" prop cannot be same or after "endDate".`
    );
    const N = je(
      si,
      y
    ), [$, T] = Nt(
      b,
      v,
      s,
      null,
      ["value", "onDateChange", "defaultValue"]
    ), [I, k] = U(!1), [P, K] = U(!1), [G, z] = U(
      $ ? rs($, l, p) : ""
    ), [F, R] = U(""), B = E(null), Y = E(null), M = E(null), { id: ee } = rt(m, void 0, Pe(ss)), { id: W } = rt(
      !se(c) && c.id ? c.id : void 0,
      void 0,
      `${Pe(ss)}-helper-text`
    ), { id: q } = rt(
      !se(o) && o.id ? o.id : void 0,
      void 0,
      `${Pe(ss)}-error-message`
    ), { id: le } = rt(
      !se(h) && h.id ? h.id : void 0,
      void 0,
      `${Pe(ss)}-label`
    ), ye = ae(() => {
      T(null), z("");
    }, [T]), te = (ue) => {
      z(ue.target.value);
    }, V = (ue) => {
      const { date: Le, error: Je } = hi(
        ue.target.value,
        l,
        w
      );
      let ze = "";
      Je && (ze = N[Je].replace("{format}", l).replace("{length}", w ? "6" : l.length.toString())), Le && !Vn(Le, x, a, d) && (ze = N.unavailableDateErrorMessage, z(rs(Le, l, p))), ze && ze !== F && (f(ze), R(ze)), !ze && ze !== F && (R(""), f("")), ze && $ && T(null), !ze && !pn(Le, $) && T(Le), _(ue);
    }, ie = ae(
      (ue = !1) => {
        k(!1), ue && B.current.focus();
      },
      [k]
    ), Se = () => {
      k(!0);
    }, Be = () => {
      I ? ie() : Se();
    }, we = (ue) => {
      var ze;
      if (!ue)
        return !0;
      const Le = (ze = M.current) == null ? void 0 : ze.contains(ue), Je = ue === Y.current;
      return !Le && !Je;
    }, Te = (ue) => {
      we(ue.relatedTarget) && ie();
    }, be = (ue) => {
      ue.key === "Escape" && (ue.preventDefault(), ie(!0));
    }, ne = ae(() => {
      const { position: ue } = Un({
        trigger: B.current,
        target: M.current,
        placement: j.bottomStart,
        flip: !0,
        offsets: { x: 0, y: 2 }
      });
      M.current.style.transform = `translate(${ue.left}px, ${ue.top}px)`;
    }, []), ce = () => {
      if (!o || !se(o) && o.children === "")
        return null;
      const ue = S(
        xe.base,
        lt.validationIcon
      );
      return /* @__PURE__ */ i(
        "svg",
        {
          className: ue,
          viewBox: "0 0 32 32",
          "aria-hidden": "true",
          focusable: "false",
          dangerouslySetInnerHTML: { __html: fn({ pathOnly: !0 }) }
        }
      );
    }, X = () => {
      if (!o || !se(o) && o.children === "")
        return null;
      const ue = se(o) ? { children: o } : o;
      return /* @__PURE__ */ i(Bt, { id: q, ...ue });
    }, re = () => {
      if (o || !c || !se(c) && c.children === "")
        return null;
      const ue = se(c) ? { children: c } : c;
      return /* @__PURE__ */ i(hn, { id: W, ...ue });
    }, me = () => {
      if (!h || !se(h) && h.children === "")
        return null;
      const ue = se(h) ? { children: h } : h;
      return /* @__PURE__ */ i(Tt, { id: le, htmlFor: ee, ...ue, size: C });
    }, ge = () => /* @__PURE__ */ i("span", { className: lt.srOnly, "aria-live": "polite", "aria-atomic": "true", children: $ && N.srDateParserLabel.replace(
      "{formattedDate}",
      rs($, l, p)
    ) }), De = () => /* @__PURE__ */ i(
      "button",
      {
        "aria-label": N.srCalendarButtonLabel,
        className: lt.calendarButton,
        dangerouslySetInnerHTML: {
          __html: pi({ class: lt.calendarButtonIcon })
        },
        disabled: u,
        onClick: Be,
        ref: Y,
        type: "button"
      }
    ), J = () => {
      if (!I)
        return;
      const ue = S(lt.popup.base, {
        [lt.popup.positioning]: I && !P,
        [lt.popup.hidden]: !I,
        [lt.popup.visible]: I && P
      }), Le = /* @__PURE__ */ i(
        "div",
        {
          "aria-label": N.srCalendarLabel,
          "aria-modal": "true",
          className: ue,
          onBlur: Te,
          onKeyDown: be,
          ref: M,
          role: "dialog",
          tabIndex: -1,
          lang: p,
          children: /* @__PURE__ */ i(Xa, { ...e, localization: N })
        }
      );
      return In(Le, document.body);
    }, Ce = ae(() => {
      r && I && ie(!0);
    }, [ie, r, I]);
    Q(() => (window.addEventListener("scroll", Ce), () => window.removeEventListener("scroll", Ce)), [Ce]);
    const Ie = ae(() => {
      I && ie(!0);
    }, [ie, I]);
    Q(() => (window.addEventListener("resize", Ie), () => window.removeEventListener("resize", Ie)), [Ie]), Q(() => {
      I ? (ne(), K(!0)) : K(!1);
    }, [I, ne]), Q(() => {
      if ($ && Vn($, x, a, d) && (z(rs($, l, p)), F && (R(""), f(""))), $ && !Vn($, x, a, d)) {
        const ue = N.unavailableDateErrorMessage;
        R(ue), f(ue), z(rs($, l, p)), T(null);
      }
    }, [l, p, $]), _e(
      t,
      () => ({
        default: B.current,
        clear: ye,
        value: $
      }),
      [ye, $]
    );
    const pe = ve(
      () => ({
        close: ie,
        isOpen: I,
        isPositioned: P,
        selectedDate: $,
        setSelectedDate: T
      }),
      [ie, I, P, $, T]
    ), de = S(
      lt.base,
      {
        [lt.size.sm]: C === ni.sm,
        [lt.invalid]: !!o
      },
      n
    );
    return /* @__PURE__ */ i(Ba.Provider, { value: pe, children: /* @__PURE__ */ L("div", { className: de, children: [
      me(),
      /* @__PURE__ */ L("div", { className: lt.wrapper, children: [
        /* @__PURE__ */ i(
          "input",
          {
            ...g,
            "aria-describedby": ke(o) ? q : ke(c) ? W : void 0,
            "aria-invalid": ke(o),
            "aria-labelledby": ke(h) ? le : void 0,
            "aria-required": D,
            className: lt.control,
            disabled: u,
            id: ee,
            onBlur: V,
            onChange: te,
            ref: B,
            required: D,
            type: "text",
            value: G
          }
        ),
        ce(),
        re(),
        X(),
        ge(),
        De()
      ] }),
      J()
    ] }) });
  }
);
bi.displayName = "DDSDatePicker";
const gs = {
  primary: "dds__divider",
  secondary: "dds__divider--secondary",
  vertical: "dds__divider--vertical",
  positionEnd: "dds__divider--vertical--end"
}, Ad = he((e, t) => {
  const {
    children: n,
    className: r,
    kind: s = "primary",
    vertical: a = !1,
    layout: o = "start",
    ...l
  } = e;
  _e(t, () => ({
    default: c.current
  }));
  const c = E(null), m = S(
    {
      [gs.primary]: !a,
      [gs.secondary]: s === "secondary",
      [gs.vertical]: a && o === "start",
      [gs.positionEnd]: o === "end"
    },
    r
  );
  return a ? /* @__PURE__ */ i("div", { ...l, className: m, ref: c, children: n }) : /* @__PURE__ */ i("hr", { ...l, className: m, ref: c });
}), _i = "Drawer", ur = {
  base: "dds__drawer",
  container: "dds__drawer__container",
  header: "dds__drawer__header",
  body: "dds__drawer__body",
  title: "dds__drawer__title",
  footer: "dds__drawer__footer",
  close: "dds__drawer__close",
  closeIcon: "dds__drawer__close-icon",
  overlay: {
    base: "dds__drawer__overlay",
    blurred: "dds__overlay--blur",
    overflowHidden: "dds__drawer__overlay--overflow-hidden"
  },
  sizes: {
    lg: "",
    // Default
    md: "dds__drawer--md",
    sm: "dds__drawer--sm",
    xs: "dds__drawer--xs"
  }
}, vs = {
  lg: "lg",
  md: "md",
  sm: "sm",
  xs: "xs"
}, Vr = {
  srCloseLabel: "Close drawer",
  backButtonLabel: "Back",
  srDrawerLabel: "Drawer"
}, ut = {
  ...ur,
  overlay: {
    ...ur.overlay,
    animation: "dds__drawer__overlay--animation"
  }
}, Ja = (e) => {
  const { children: t, className: n, headingLevel: r = "h2", ...s } = e, a = r, o = S(ur.title, n);
  return /* @__PURE__ */ i(a, { ...s, className: o, children: t });
};
Ja.displayName = "DDSDrawerTitle";
const Hd = he((e, t) => {
  const {
    children: n,
    className: r,
    footer: s,
    localization: a = Vr,
    open: o = !1,
    onClose: l = () => null,
    size: c,
    width: m,
    title: u,
    unmountOnClose: d = !0
  } = e, h = je(Vr, a), { backButtonLabel: p } = h;
  _e(t, () => ({
    default: y.current
  }));
  const y = E(null), _ = E(null), v = E(null), f = E(null), w = E(null), [D, C] = U(!1), [x, b] = U(!0);
  Q(() => {
    o ? (C(!0), b(!1)) : b(!0);
  }, [o, x]), Q(() => (D && o && !x && (m && (v.current.style.width = m), $(!0), g(), f.current.focus(), w.current = jn(v.current)), o || ($(!1), N()), () => {
    $(!1), w.current && w.current.dispose();
  }), [D, o, x, m]);
  const g = () => {
    _.current = document.activeElement;
  }, N = () => {
    var B;
    (B = _.current) != null && B.focus && _.current.focus();
  }, $ = (B) => {
    B ? document.body.classList.add(ut.overlay.overflowHidden) : document.body.classList.remove(ut.overlay.overflowHidden);
  }, T = (B) => {
    switch (B.key) {
      case "Escape":
        l();
        break;
    }
  }, I = () => {
    d && !o && C(!1);
  }, k = () => /* @__PURE__ */ i("div", { className: ut.header, children: /* @__PURE__ */ i(
    "button",
    {
      className: ut.close,
      dangerouslySetInnerHTML: {
        __html: bs({ class: ut.closeIcon }) + p
      },
      onClick: l,
      ref: f
    }
  ) }), { id: P } = rt(
    se(u) ? void 0 : u.id,
    void 0,
    Pe(_i)
  ), K = () => {
    const B = se(u) ? { children: u } : u;
    return /* @__PURE__ */ L("div", { className: ut.body, children: [
      ke(u) && /* @__PURE__ */ i(Ja, { ...B, id: P }),
      n
    ] });
  }, G = () => s ? /* @__PURE__ */ i("div", { className: ut.footer, children: s }) : null, z = S(
    ut.base,
    {
      [ut.sizes.lg]: c === vs.lg,
      [ut.sizes.md]: c === vs.md,
      [ut.sizes.sm]: c === vs.sm,
      [ut.sizes.xs]: c === vs.xs
    },
    r
  ), F = S(
    ut.overlay.base,
    ut.overlay.animation
  ), R = /* @__PURE__ */ L(
    "div",
    {
      className: z,
      onKeyDown: T,
      ref: y,
      "aria-hidden": x,
      role: "dialog",
      "aria-modal": !0,
      "aria-labelledby": ke(u) ? P : void 0,
      children: [
        /* @__PURE__ */ i("div", { className: F, "aria-hidden": x, onClick: l }),
        /* @__PURE__ */ L(
          "div",
          {
            className: ut.container,
            ref: v,
            onAnimationEnd: I,
            children: [
              k(),
              K(),
              G()
            ]
          }
        )
      ]
    }
  );
  return D ? In(R, document.body) : null;
}), Qa = ct(null), eo = () => {
  const e = dt(Qa);
  if (!e)
    throw new Error("useDropdownContext must be used within a DDSDropdownContext.Provider");
  return e;
}, to = "Dropdown", ys = {
  noOptionsLabel: "No options found",
  selectedLabel: "selected",
  srClearLabel: "Clear selected options",
  selectAllLabel: "Select all"
}, Ae = {
  base: "dds__dropdown",
  isMultiple: "dds__dropdown--is-multiple",
  isPressing: "dds__dropdown--is-pressing",
  sizes: {
    sm: "dds__dropdown--sm",
    lg: ""
  },
  inputContainer: "dds__dropdown__input-container",
  inputWrapper: "dds__dropdown__input-wrapper",
  inputField: "dds__dropdown__input-field",
  inputFieldHidden: "dds__dropdown__input-field-hidden",
  invalid: "dds__is--invalid",
  tag: "dds__dropdown__tag",
  chevron: "dds__dropdown__chevron",
  popup: {
    base: "dds__dropdown__popup",
    positioning: "dds__dropdown__popup--positioning",
    visible: "dds__dropdown__popup--visible",
    hidden: "dds__dropdown__popup--hidden"
  },
  list: {
    base: "dds__dropdown__list",
    empty: "dds__dropdown__list--empty"
  },
  group: "dds__dropdown__group",
  groupTitle: "dds__dropdown__group-title",
  item: "dds__dropdown__item",
  itemOption: "dds__dropdown__item-option",
  itemSelected: "dds__dropdown__item-selected",
  itemLabel: "dds__dropdown__item-label",
  notice: "dds__dropdown__notice",
  selectAll: "dds__dropdown__select-all",
  listItemSeparator: "dds__dropdown__list-separator",
  helperText: "dds__input-text__helper",
  errorText: "dds__invalid-feedback",
  error: "dds__error",
  errorIcon: "dds__dropdown__feedback__icon"
}, ws = {
  single: "single",
  multiple: "multiple"
}, Wr = {
  sm: "sm",
  lg: "lg"
}, gi = {
  noOptionsLabel: ys.noOptionsLabel,
  selectedLabel: ys.selectedLabel,
  selectAllLabel: ys.selectAllLabel,
  srClearLabel: ys.srClearLabel
}, no = (e) => {
  const { label: t, children: n } = e, r = Pe(to), s = E(Me()).current, a = `${r}-group-${s}`;
  return /* @__PURE__ */ L("li", { role: "presentation", children: [
    /* @__PURE__ */ i("span", { className: Ae.groupTitle, id: a, role: "group", children: t }),
    /* @__PURE__ */ i("ul", { "aria-labelledby": a, className: Ae.group, role: "group", children: n })
  ] });
};
no.displayName = "DDSDropdownGroup";
const mr = (e) => {
  const { index: t, className: n, inactive: r = !1, label: s, value: a, ...o } = e, {
    close: l,
    inputRef: c,
    keyboardFocus: m,
    handleSelect: u,
    isMultiple: d,
    isOpen: h,
    isPositioned: p,
    value: y,
    setIsFiltering: _
  } = eo(), { focusedItem: v, moveDown: f, moveUp: w, resetIndex: D, setFocusedIndex: C } = m, x = E(null);
  Q(() => {
    var I, k;
    h && p && ((I = v == null ? void 0 : v.index) == null ? void 0 : I.y) === (t == null ? void 0 : t.y) && ((k = x.current) == null || k.focus());
  }, [v, t, h, p]);
  const b = (I) => {
    var k;
    switch (I.key) {
      case "Enter":
        I.preventDefault(), g();
        break;
      case "ArrowDown":
        I.preventDefault(), f();
        break;
      case "ArrowUp":
        I.preventDefault(), w();
        break;
      default:
        (k = c == null ? void 0 : c.current) == null || k.focus(), D();
        break;
    }
  }, g = () => {
    if (!r) {
      if (u({ label: s, value: a }), d) {
        t != null && t.y && C({ y: t == null ? void 0 : t.y });
        return;
      }
      _(!1), l();
    }
  }, N = S(Ae.itemOption, n), $ = S(xe.base, Ae.itemSelected), T = !!(d && A.array(y) && y.includes(a) || !d && y === a);
  return /* @__PURE__ */ i("li", { className: Ae.item, role: "none", children: /* @__PURE__ */ L(
    "button",
    {
      ...o,
      "aria-disabled": r,
      type: "button",
      className: N,
      "data-selected": T,
      role: "option",
      ref: x,
      tabIndex: -1,
      onKeyDown: b,
      onClick: g,
      children: [
        /* @__PURE__ */ i("span", { className: Ae.itemLabel, children: s }),
        !d && /* @__PURE__ */ i(
          "svg",
          {
            className: $,
            viewBox: "0 0 32 32",
            "aria-hidden": "true",
            focusable: "false",
            dangerouslySetInnerHTML: { __html: Cr({ pathOnly: !0 }) }
          }
        )
      ]
    }
  ) });
};
mr.displayName = "DDSDropdownOption";
const so = (e) => {
  const { index: t, localization: n, ...r } = e, {
    handleSelectAll: s,
    isAllSelected: a,
    isIndeterminate: o,
    isOpen: l,
    isPositioned: c,
    inputRef: m,
    keyboardFocus: u
  } = eo(), { focusedItem: d, moveDown: h, moveUp: p, resetIndex: y } = u, _ = E(null);
  Q(() => {
    var C, x;
    l && c && ((C = d == null ? void 0 : d.index) == null ? void 0 : C.y) === (t == null ? void 0 : t.y) && ((x = _.current) == null || x.focus());
  }, [d, t, l, c]);
  const v = (C) => {
    var x;
    switch (C.key) {
      case "Enter":
        C.preventDefault(), f();
        break;
      case "ArrowDown":
        C.preventDefault(), h();
        break;
      case "ArrowUp":
        C.preventDefault(), p();
        break;
      default:
        (x = m == null ? void 0 : m.current) == null || x.focus(), y();
        break;
    }
  }, f = () => {
    s();
  }, w = S(Ae.item, Ae.selectAll), D = a ? "true" : o ? "mixed" : "false";
  return /* @__PURE__ */ i("li", { className: w, role: "none", children: /* @__PURE__ */ i(
    "button",
    {
      ...r,
      type: "button",
      className: Ae.itemOption,
      role: "option",
      "data-selected": D,
      tabIndex: -1,
      "aria-checked": D,
      onKeyDown: v,
      onClick: f,
      ref: _,
      children: /* @__PURE__ */ i("span", { className: Ae.itemLabel, children: n == null ? void 0 : n.selectAllLabel })
    }
  ) });
};
so.displayName = "DDSDropdownSelectAll";
const vi = "Tag", yi = {
  lg: "lg",
  md: "md",
  sm: "sm"
}, wi = {
  blue: "blue",
  green: "green",
  yellow: "yellow",
  orange: "orange",
  red: "red",
  berry: "berry",
  purple: "purple",
  gray: "gray"
}, Ci = {
  dismiss: !1,
  srDismiss: "dismiss tag"
}, an = {
  base: "dds__tag",
  colors: {
    blue: "",
    // Default
    green: "dds__tag--green",
    yellow: "dds__tag--yellow",
    orange: "dds__tag--orange",
    red: "dds__tag--red",
    berry: "dds__tag--berry",
    purple: "dds__tag--purple",
    gray: "dds__tag--gray"
  },
  inactive: "dds__tag--inactive",
  sizes: {
    lg: "",
    // Default
    md: "dds__tag--md",
    sm: "dds__tag--sm"
  },
  icon: "dds__tag__icon",
  closeButton: "dds__tag__close-button",
  closeButtonIcon: "dds__tag__close-button__icon"
}, Di = {
  srDismiss: Ci.srDismiss
}, Ur = {
  button: "button",
  anchor: "anchor"
}, qn = (e = {}) => Ze({ ...e, path: '<path d="M32 1.64l-1.64-1.64-14.36 14.4-14.36-14.3-1.64 1.64 14.3 14.26-14.2 14.26 1.64 1.74 14.26-14.3 14.26 14.3 1.64-1.64-14.3-14.36z"/>' }), ro = he((e, t) => {
  const {
    children: n,
    className: r,
    dismissible: s = !1,
    inactive: a = !1,
    icon: o,
    id: l,
    localization: c,
    color: m = wi.blue,
    size: u = yi.lg,
    element: d = Ur.button,
    onDismissClick: h = () => null,
    ...p
  } = e, y = E(null), _ = E(null), v = E(null);
  _e(t, () => ({
    default: y.current || _.current,
    wrapper: v.current
  }));
  const f = je(Di, c), w = E(Me()).current, D = Pe(vi), C = l || `${D}-${w}`, x = S(
    an.base,
    an.colors[m],
    an.sizes[u],
    { [an.inactive]: a },
    r
  );
  return /* @__PURE__ */ L("div", { className: x, ref: v, children: [
    d === Ur.button ? /* @__PURE__ */ L(
      "button",
      {
        ...p,
        type: "button",
        id: s || l ? C : void 0,
        disabled: a || void 0,
        ref: y,
        children: [
          Yt({ icon: o, className: an.icon }),
          n
        ]
      }
    ) : /* @__PURE__ */ L(
      "a",
      {
        ...p,
        id: s || l ? C : void 0,
        "aria-disabled": a || void 0,
        ref: _,
        children: [
          Yt({ icon: o, className: an.icon }),
          n
        ]
      }
    ),
    s && /* @__PURE__ */ i(
      "button",
      {
        type: "button",
        className: an.closeButton,
        onClick: h,
        "aria-label": f.srDismiss,
        "aria-describedby": C,
        disabled: a,
        children: /* @__PURE__ */ i(
          "svg",
          {
            className: an.closeButtonIcon,
            dangerouslySetInnerHTML: { __html: qn({ pathOnly: !0 }) },
            viewBox: "0 0 32 32"
          }
        )
      }
    )
  ] });
});
function Sn(e, t, n = !1) {
  var r;
  return function() {
    var s = this, a = arguments, o = function() {
      r = null, n || e.apply(s, a);
    }, l = n && !r;
    clearTimeout(r), r = setTimeout(o, t), l && e.apply(s, a);
  };
}
const xi = he((e, t) => {
  const {
    closeOnScroll: n = !0,
    className: r,
    defaultValue: s,
    errorMessage: a,
    helperText: o,
    id: l,
    inactive: c = !1,
    label: m,
    localization: u,
    onBlur: d = () => null,
    onChange: h = () => null,
    onClick: p = () => null,
    onKeyDown: y = () => null,
    onSelectionChange: _,
    options: v,
    size: f,
    selectAll: w = !0,
    selection: D = ws.single,
    value: C,
    ...x
  } = e, b = je(gi, u), [g, N, $] = Nt(
    C,
    _,
    s,
    null,
    ["value", "onSelectionChange", "defaultValue"]
  );
  Q(() => {
    A.string(g) && D === ws.multiple && fe.warn(
      'DDSDropdown: when using selection="multiple" the value need to be "string[]" or "null".'
    ), A.array(g) && D === ws.single && fe.warn(
      'DDSDropdown: when using selection="single" the value need to be "string" or "null".'
    );
  }, [g, D]);
  const T = D === ws.multiple && (g === null || A.array(g)), [I, k] = U(!1), [P, K] = U(!1), [G, z] = U(!1), F = E(null), R = E(null), B = E(null), Y = ve(() => {
    let O = T && !I ? 1 : 0;
    return v.reduce((oe, Ne) => {
      if ("options" in Ne) {
        const Ge = Ne.options.map((gn) => ({
          ...gn,
          index: { y: O++ }
        }));
        oe.push({ ...Ne, options: Ge });
      } else
        oe.push({ ...Ne, index: { y: O++ } });
      return oe;
    }, []);
  }, [I, T, v]), M = ve(() => Y.reduce((O, oe) => ("options" in oe ? oe.options.forEach((Ne) => O.push(Ne)) : O.push(oe), O), []), [Y]), ee = ve(
    () => M.find((O) => O.value === g) || null,
    [M, g]
  ), [W, q] = U(
    T ? "" : ee ? ee.label : ""
  ), [le, ye] = U(g);
  g !== le && (T || q(ee ? ee.label : ""), ye(g)), dl(() => {
    var O, oe;
    T && g && g.length > 0 ? F.current.style.paddingLeft = `calc(${(oe = (O = B.current) == null ? void 0 : O.wrapper) == null ? void 0 : oe.offsetWidth}px + 1rem)` : F.current.style.paddingLeft = "revert-layer";
  }, [T, g, f, u]);
  const te = ve(() => I ? Y.reduce((O, oe) => {
    if ("options" in oe) {
      if (oe.label.toLocaleLowerCase().includes(W.toLowerCase()))
        return O.push(oe), O;
      const Ne = oe.options.filter(
        (Ge) => Ge.label.toLowerCase().includes(W.toLowerCase())
      );
      return Ne.length > 0 && O.push({ ...oe, options: Ne }), O;
    }
    return oe.label.toLowerCase().includes(W.toLowerCase()) && O.push(oe), O;
  }, []) : Y, [Y, W, I]), V = ve(() => te.reduce((O, oe) => ("options" in oe ? oe.options.forEach((Ne) => O.push(Ne)) : O.push(oe), O), []), [te]), ie = hs({
    items: T && !I ? [
      { value: "select-all", label: "select-all", index: { y: 0 } },
      ...V
    ] : V
  }), { moveDown: Se, moveUp: Be } = ie, we = E(Me()).current, Te = Pe(to), be = l || `${Te}-${we}`, ne = `${Te}-popup-${we}`, ce = `${Te}-list-${we}`, X = !se(a) && a.id ? a.id : `${Te}-error-${we}`, re = !se(o) && o.id ? o.id : `${Te}-helper-${we}`, me = !se(m) && m.id ? m.id : `${Te}-label-${we}`, ge = ae(
    (O) => {
      T ? g ? g.includes(O.value) ? N(g.filter((oe) => oe !== O.value)) : g.includes(O.value) || N([...g, O.value]) : N([O.value]) : N(O.value);
    },
    [T, N, g]
  ), De = ve(
    () => M.reduce((O, oe) => (oe.inactive || O.push(oe), O), []),
    [M]
  ), J = ve(
    () => T && g !== null && g.length === M.length,
    [T, M, g]
  ), Ce = T && (g === null || g.length === 0), Ie = ve(
    () => T && g !== null && g.length > 0 && g.length < M.length,
    [T, M, g]
  ), pe = ae(() => {
    if (J) {
      const O = M.reduce((oe, Ne) => (Ne.inactive && (g != null && g.includes(Ne.value)) && oe.push(Ne.value), oe), []);
      N(O.length > 0 ? O : null);
      return;
    }
    if (Ie) {
      const O = De.every(
        (Ne) => g == null ? void 0 : g.includes(Ne.value)
      );
      let oe = [];
      O ? oe = M.reduce((Ne, Ge) => (Ge.inactive && (g != null && g.includes(Ge.value)) && Ne.push(Ge.value), Ne), []) : oe = M.reduce((Ne, Ge) => (Ge.inactive && !(g != null && g.includes(Ge.value)) || Ne.push(Ge.value), Ne), []), N(oe.length > 0 ? oe : null);
      return;
    }
    if (Ce) {
      N(
        M.reduce((O, oe) => (oe.inactive || O.push(oe.value), O), [])
      );
      return;
    }
  }, [
    J,
    Ie,
    Ce,
    M,
    N,
    g,
    De
  ]), de = ae(() => {
    const O = M.reduce((oe, Ne) => (Ne.inactive && (g != null && g.includes(Ne.value)) && oe.push(Ne.value), oe), []);
    N(O.length > 0 ? O : null);
  }, [N, M, g]), ue = ae(
    (O = !0) => {
      var oe;
      ie.resetIndex(), K(!1), O && ((oe = F.current) == null || oe.focus());
    },
    [ie]
  ), Le = ae(
    (O) => {
      O.target !== R.current && O.target !== F.current && n && P && ue(!1);
    },
    [ue, n, P]
  ), Je = ae(() => {
    if (!P) {
      z(!1);
      return;
    }
    const O = F.current.getBoundingClientRect().width;
    R.current.style.width = `${O}px`;
    const { position: oe } = Un({
      trigger: F.current,
      target: R.current,
      placement: j.bottom,
      flip: !0,
      offsets: { x: 0, y: 4 }
    });
    R.current.style.transform = `translate(${oe.left}px, ${oe.top}px)`, z(!0);
  }, [P]), ze = ae(() => {
    var O;
    K(!0), (O = F.current) == null || O.focus();
  }, []), pt = () => {
    P ? ue() : ze();
  }, $t = (O) => {
    var Ge;
    if (!O)
      return !0;
    const oe = (Ge = R.current) == null ? void 0 : Ge.contains(O), Ne = F.current === O;
    return !oe && !Ne;
  }, Ot = (O) => {
    $t(O.relatedTarget) && (T ? (q(""), k(!1), ue(!1)) : (ee && W === "" && ($ && q(ee.label), N(null)), ee && W !== "" && W !== ee.label && q(ee.label), ee || q(""), k(!1), ue(!1))), d(O);
  }, ft = (O) => {
    P || ze(), k(O.target.value !== ""), q(O.target.value), h(O);
  }, Gt = (O) => {
    pt(), p(O);
  }, Zt = (O) => {
    switch (O.key) {
      case "Enter":
        O.preventDefault(), pt();
        break;
      case "ArrowDown":
        P ? (O.preventDefault(), Se()) : ze();
        break;
      case "ArrowUp":
        P && (O.preventDefault(), Be());
        break;
      case "Escape":
        ue();
        break;
    }
    y(O);
  }, Ct = (O) => {
    P && $t(O.relatedTarget) && (T && (q(""), k(!1)), ue(!1));
  }, _n = (O) => {
    switch (O.key) {
      case "Escape":
        ue();
        break;
    }
  }, sn = ve(
    () => Sn(() => {
      F.current && R.current && Je();
    }, 50),
    [Je, F, R]
  );
  Q(() => (window.addEventListener("scroll", Le, !0), () => window.removeEventListener("scroll", Le, !0)), [Le]), Q(() => {
    Je();
  }, [te, Je]), Q(() => {
    const O = new ResizeObserver(sn);
    return O.observe(F.current), () => O && O.disconnect && O.disconnect();
  }, [sn, F]);
  const Tn = ve(
    () => ({
      close: ue,
      inputRef: F,
      isAllSelected: J,
      isIndeterminate: Ie,
      isMultiple: T,
      isOpen: P,
      isPositioned: G,
      handleSelect: ge,
      handleSelectAll: pe,
      keyboardFocus: ie,
      setIsFiltering: k,
      value: g
    }),
    [
      ue,
      F,
      J,
      Ie,
      T,
      P,
      G,
      ge,
      pe,
      ie,
      k,
      g
    ]
  );
  _e(
    t,
    () => ({
      clear: de,
      close: ue,
      default: F.current,
      dropdown: F.current,
      open: ze,
      value: g
    }),
    [de, ue, ze, g]
  );
  const Gn = () => {
    if (!a)
      return null;
    const O = S(xe.base, Ae.errorIcon);
    return /* @__PURE__ */ i(
      "svg",
      {
        className: O,
        viewBox: "0 0 32 32",
        "aria-hidden": "true",
        focusable: "false",
        dangerouslySetInnerHTML: { __html: fn({ pathOnly: !0 }) }
      }
    );
  }, Zn = () => {
    if (!a)
      return null;
    const O = se(a) ? { children: a } : a;
    return /* @__PURE__ */ i(Bt, { id: X, ...O });
  }, at = () => {
    if (!o || a)
      return null;
    const O = se(o) ? { children: o } : o;
    return /* @__PURE__ */ i(hn, { id: re, ...O });
  }, $n = () => {
    if (!m)
      return null;
    const O = se(m) ? { children: m } : m;
    return /* @__PURE__ */ i(Tt, { id: me, htmlFor: be, ...O });
  }, Pn = () => {
    const O = S(Ae.chevron);
    return /* @__PURE__ */ i(
      "svg",
      {
        className: O,
        viewBox: "0 0 32 32",
        "aria-hidden": "true",
        focusable: "false",
        dangerouslySetInnerHTML: { __html: kn({ pathOnly: !0 }) }
      }
    );
  }, Mn = () => {
    if (!T || !g || g.length === 0)
      return;
    const O = M.filter((oe) => g.includes(oe.value)).map((oe) => oe.label);
    return /* @__PURE__ */ L(
      ro,
      {
        className: Ae.tag,
        color: "gray",
        dismissible: !0,
        inactive: c,
        title: O.join(", "),
        onDismissClick: () => {
          de(), ue(!0);
        },
        ref: B,
        size: f === Wr.sm ? "sm" : "lg",
        tabIndex: -1,
        localization: { srDismiss: b.srClearLabel },
        children: [
          g.length,
          " ",
          b.selectedLabel
        ]
      }
    );
  }, Ln = () => {
    let O = T && !I ? 2 : 1;
    const oe = T && !I ? V.length + 1 : V.length;
    return te.map((Ne, Ge) => {
      if ("options" in Ne) {
        const { options: gn, ...Xn } = Ne;
        return /* @__PURE__ */ cs(no, { ...Xn, key: `${we}-main-options-${Ge}` }, gn.map((Jn, Qn) => /* @__PURE__ */ cs(
          mr,
          {
            ...Jn,
            "aria-posinset": O++,
            "aria-setsize": oe,
            key: `${we}-main-options-${Ge}-${Qn}`
          }
        )));
      }
      return /* @__PURE__ */ cs(
        mr,
        {
          ...Ne,
          "aria-posinset": O++,
          "aria-setsize": oe,
          key: `${we}-main-options-${Ge}`
        }
      );
    });
  }, ht = () => {
    const O = S(Ae.popup.base, {
      [Ae.popup.positioning]: P && !G,
      [Ae.popup.hidden]: !P,
      [Ae.popup.visible]: P && G
    });
    return /* @__PURE__ */ i(
      "div",
      {
        className: O,
        id: ne,
        ref: R,
        role: "presentation",
        onKeyDown: _n,
        onBlur: Ct,
        tabIndex: -1,
        children: te.length > 0 ? /* @__PURE__ */ L(
          "ul",
          {
            className: Ae.list.base,
            id: ce,
            role: "listbox",
            tabIndex: -1,
            children: [
              T && w && !I && /* @__PURE__ */ L(en, { children: [
                /* @__PURE__ */ i(
                  so,
                  {
                    index: { y: 0 },
                    "aria-posinset": 1,
                    "aria-setsize": V.length + 1,
                    localization: b,
                    "aria-disabled": De.length === 0,
                    disabled: De.length === 0
                  }
                ),
                /* @__PURE__ */ i(
                  "li",
                  {
                    role: "separator",
                    className: Ae.listItemSeparator
                  }
                )
              ] }),
              Ln()
            ]
          }
        ) : /* @__PURE__ */ i("div", { className: Ae.notice, children: b.noOptionsLabel })
      }
    );
  }, Xt = S(
    Ae.base,
    {
      [Ae.sizes.sm]: f === Wr.sm,
      [Ae.isMultiple]: T,
      [Ae.invalid]: !!a
    },
    r
  ), En = a ? X : o ? re : void 0;
  return /* @__PURE__ */ i(Qa.Provider, { value: Tn, children: /* @__PURE__ */ L("div", { className: Xt, children: [
    /* @__PURE__ */ L("div", { className: Ae.inputContainer, children: [
      $n(),
      /* @__PURE__ */ L("div", { className: Ae.inputWrapper, children: [
        /* @__PURE__ */ i(
          "input",
          {
            ...x,
            "aria-controls": ce,
            "aria-describedby": En,
            "aria-expanded": P,
            "aria-invalid": !!a,
            "aria-labelledby": me,
            autoComplete: "off",
            className: Ae.inputField,
            disabled: c,
            id: be,
            onBlur: Ot,
            onChange: ft,
            onClick: Gt,
            onKeyDown: Zt,
            ref: F,
            role: "combobox",
            type: "text",
            value: W
          }
        ),
        T && Mn(),
        Gn(),
        at(),
        Zn(),
        Pn()
      ] })
    ] }),
    ht()
  ] }) });
});
xi.displayName = "DDSDropdown";
const Cs = "FileInput", jr = {
  base: "dds__file-input",
  size: {
    lg: "",
    sm: "dds__file-input--sm"
  },
  button: "dds__file-input__button",
  control: "dds__file-input__control",
  wrapper: "dds__file-input__wrapper",
  label: "dds__file-input__label",
  helperText: "dds__file-input__helper-text",
  errorText: "dds__error-text",
  list: "dds__file-input__list",
  srLabel: "dds__sr-only",
  item: {
    base: "dds__file-input__item",
    text: "dds__file-input__item__text",
    content: "dds__file-input__item__content",
    name: "dds__file-input__item__name",
    size: "dds__file-input__item__size",
    uploading: "dds__file-input__item--uploading",
    success: "dds__file-input__item--success",
    error: "dds__file-input__item--error",
    feedback: "dds__file-input__item__feedback",
    feedbackIcon: "dds__file-input__item__feedback__icon",
    close: "dds__file-input__item__close"
  }
}, yt = {
  browseButtonLabel: "Browse files",
  uploadingMessage: "Uploading.",
  successMessage: "Success.",
  // Component level errors
  errorMessageMaxFileCount: "The following file(s) exceed the allowed number of files: {fileNames}.",
  errorMessageMaxFileSize: "The following file(s) exceed the allowed size limit: {fileNames}.",
  errorMessageFileType: "The following file(s) types are not allowed: {fileNames}.",
  // Item level errors
  errorAcceptedFileTypes: "**Error:** File type not supported.",
  errorMessage: "**Error:** A problem occurred. Try again.",
  errorMaxFileSize: "**Error:** File size exceeds the limit.",
  errorMaxFileCount: "**Error:** File count exceeds the limit.",
  srFileRemovedDescription: "{fileName} has been removed",
  srFileAddedDescription: "{fileName} uploaded successfully",
  srRemoveFileButton: "Remove file {fileName}",
  /* @deprecated --
   * srButtonUnavailableDescription
   * not necessary since the button should always be available
   * */
  srButtonUnavailableDescription: "Reached the maximum number of selectable files.",
  /* @deprecated --
   * srButtonAvailable
   * not necessary since the button should always be available
   * */
  srButtonAvailable: "The browse files button is available",
  /* @deprecated --
   * srButtonUnavailable
   * not necessary since the button should always be available
   * */
  srButtonUnavailable: "The browse files button is unavailable",
  /* @deprecated
   * removeFileAriaLabel
   * use srRemoveFileButton instead
   * */
  removeFileAriaLabel: "Remove file"
}, qr = {
  maxFileCount: 6,
  maxFileSize: 1e7
}, Oe = {
  ...jr,
  buttonIcon: "dds__file-input__button-icon",
  label: "dds__file-input__label",
  srOnly: "dds__file-input--sr-only",
  item: {
    ...jr.item,
    feedbackMessage: "dds__file-input__item__feedback__message",
    nameMeasurer: "dds__file-input__item__name-measurer"
  }
}, pr = {
  browseButtonLabel: yt.browseButtonLabel,
  errorMessageFileType: yt.errorMessageFileType,
  errorMessageMaxFileCount: yt.errorMessageMaxFileCount,
  errorMessageMaxFileSize: yt.errorMessageMaxFileSize,
  fileErrorMessage: yt.errorMessage,
  fileErrorMessageFileType: yt.errorAcceptedFileTypes,
  fileErrorMessageMaxFileCount: yt.errorMaxFileCount,
  fileErrorMessageMaxFileSize: yt.errorMaxFileSize,
  srFileRemovedDescription: yt.srFileRemovedDescription,
  srFileAddedDescription: yt.srFileAddedDescription,
  srRemoveFileButton: yt.srRemoveFileButton,
  successMessage: yt.successMessage,
  uploadingMessage: yt.uploadingMessage
}, Ds = { sm: "sm", md: "md", lg: "lg", xl: "xl" }, on = {
  left: (
    /*@deprecated*/
    "left"
  ),
  right: (
    /*@deprecated*/
    "right"
  ),
  start: "start",
  end: "end",
  top: "top",
  bottom: "bottom"
}, Si = 500, fr = {
  srCompletedText: "Completed Loading"
};
/*@deprecated*/
fr.srCompletedText;
const ot = {
  main: {
    base: "dds__loading-indicator",
    sizes: {
      sm: "dds__loading-indicator--sm",
      md: "dds__loading-indicator--md",
      lg: "dds__loading-indicator--lg"
    },
    labelPlacement: {
      top: "dds__loading-indicator__label--top",
      /** @deprecated use end instead */
      right: "dds__loading-indicator__label--right",
      /** @deprecated use start instead */
      left: "dds__loading-indicator__label--left",
      end: "dds__loading-indicator__label--end",
      start: "dds__loading-indicator__label--start"
    }
  },
  overlay: {
    base: "dds__loading-indicator__overlay",
    overflowHidden: "dds__loading-indicator__overlay--overflow-hidden",
    blur: "dds__loading-indicator__overlay--blur"
  },
  spinner: "dds__loading-indicator__spinner",
  label: "dds__loading-indicator__label",
  wrapper: "dds__loading-indicator__wrapper",
  container: "dds__loading-indicator__container"
}, xs = {
  [on.bottom]: on.bottom,
  [on.start]: on.start,
  [on.end]: on.end,
  [on.top]: on.top
}, Fs = {
  transparent: "transparent",
  blurred: "blurred"
}, dn = {
  default: "dds__overlay",
  blur: "dds__overlay--blur",
  absolute: "dds__overlay--absolute",
  overflow: "dds__overlay--overflow-hidden"
}, Pr = he(
  (e, t) => {
    const {
      children: n,
      className: r,
      localization: s,
      completedTimeout: a = Si,
      open: o = !0,
      overlay: l = !1,
      overlayKind: c = Fs.transparent,
      placement: m = xs.bottom,
      size: u = Ds.xl,
      ...d
    } = e, h = je(fr, s), p = E(), y = E(null), _ = E(null), v = E(null), [f, w] = U(l), [D, C] = U(!1), [x, b] = U();
    _e(t, () => ({
      default: _.current,
      overlay: v.current
    }));
    const g = ae(() => {
      v.current && (y.current = jn(v.current), v.current.focus()), document.body.classList.add(ot.overlay.overflowHidden), b(void 0), w(!1);
    }, [v]), N = ae(() => {
      C(!0), b(h.srCompletedText), y.current && (y.current.dispose(), y.current = null), p.current = setTimeout(() => {
        w(!0), C(!1), document.body.classList.remove(ot.overlay.overflowHidden);
      }, a);
    }, [h, a]);
    Q(() => (f === !0 && o === !0 && !D ? g() : f === !1 && o === !1 && !D && N(), () => {
      l && (o === !1 && D && p && p.current && clearTimeout(p.current), o && f === !1 && document.body.classList.remove(ot.overlay.overflowHidden));
    }), [
      o,
      l,
      f,
      D,
      p,
      g,
      N
    ]);
    const $ = S(
      ot.main.base,
      {
        [ot.main.sizes.sm]: u === Ds.sm,
        [ot.main.sizes.md]: u === Ds.md,
        [ot.main.sizes.lg]: u === Ds.lg
      },
      r
    ), T = S(ot.label, {
      [ot.main.labelPlacement.top]: m === xs.top,
      [ot.main.labelPlacement.start]: m === xs.start,
      [ot.main.labelPlacement.end]: m === xs.end
    }), I = S(ot.overlay.base, {
      [ot.overlay.blur]: c === Fs.blurred
    }), k = () => /* @__PURE__ */ L("div", { ...d, ref: _, className: $, children: [
      n ? /* @__PURE__ */ i(
        "div",
        {
          "aria-live": "polite",
          "aria-description": x,
          className: T,
          children: n
        }
      ) : null,
      /* @__PURE__ */ i("div", { className: ot.spinner })
    ] });
    return l ? (() => /* @__PURE__ */ L("div", { ...d, className: ot.container, children: [
      /* @__PURE__ */ i("div", { ref: v, className: I, "aria-hidden": f }),
      /* @__PURE__ */ i("div", { className: ot.wrapper, "aria-hidden": f, children: k() })
    ] }))() : k();
  }
);
Pr.displayName = "DDSLoadingIndicator";
const Ii = "Tooltip", ki = {
  topStart: "top-start",
  top: "top",
  topEnd: "top-end",
  rightStart: "right-start",
  right: "right",
  rightEnd: "right-end",
  bottomStart: "bottom-start",
  bottom: "bottom",
  bottomEnd: "bottom-end",
  leftStart: "left-start",
  left: "left",
  leftEnd: "left-end"
}, wn = {
  tooltip: "dds__tooltip",
  tooltipMaxContent: "dds__tooltip--max-content",
  show: "dds__tooltip--show",
  body: "dds__tooltip__body",
  bodyNoTitle: "dds__tooltip__body--no-title",
  title: "dds__tooltip__title",
  animating: "dds__tooltip--animating",
  dismiss: "dds__tooltip__dismiss",
  pointer: "dds__tooltip__pointer"
}, ao = (e) => {
  const { children: t, className: n, headingLevel: r = "h6", ...s } = e, a = r, o = S(wn.title, n);
  return /* @__PURE__ */ i(a, { ...s, className: o, children: t });
};
ao.displayName = "DDSTooltipTitle";
const oo = he((e, t) => {
  const {
    id: n,
    children: r,
    className: s,
    placement: a = ki.top,
    title: o,
    trigger: l,
    unmountOnClose: c = !0,
    ...m
  } = e, [u, d] = U(!1), [h, p] = U(!1), [y, _] = U(!1), [v, f] = U(!1), [w, D] = U(!1), [C, x] = U(!1), b = E(null), g = E(null), N = E(null), { id: $ } = rt(n, void 0, Pe(Ii)), T = (M) => {
    if (!M)
      return;
    g.current = M.default ? M.default : M;
    const { ref: ee } = l;
    typeof ee == "function" ? ee(M) : ee && (ee.current = M);
  }, I = (M) => {
    x(!0), f(!0), y || _(!0), l.props.onMouseEnter && l.props.onMouseEnter(M);
  }, k = (M) => {
    x(!1), l.props.onMouseLeave && l.props.onMouseLeave(M), !w && (f(!1), p(!0), d(!1));
  }, P = (M) => {
    D(!0), f(!0), y || _(!0), l.props.onFocus && l.props.onFocus(M);
  }, K = (M) => {
    D(!1), l.props.onBlur && l.props.onBlur(M), !C && (f(!1), p(!0), d(!1));
  }, G = () => {
    u || (p(!1), c && _(!1));
  };
  Q(() => {
    if (v) {
      if (!g.current || !b.current || !N.current)
        return;
      const { position: M, pointer: ee } = Un({
        trigger: g.current,
        target: b.current,
        placement: a,
        placementFallback: La(a),
        flip: !0,
        adjustToEdge: !0,
        offsets: { x: 12, y: 12 },
        pointer: 12,
        pointerOffset: { x: 12, y: 12 }
      });
      b.current.style.transform = `translate(${M.left}px, ${M.top}px)`, N.current.style.left = `${ee.left}px`, N.current.style.top = `${ee.top}px`, d(() => !0);
    }
  }, [v, a]);
  const z = S(
    wn.tooltip,
    // Max content class is used on mobile screen to get the tooltip to 100% width
    wn.tooltipMaxContent,
    {
      [wn.animating]: v || h,
      [wn.show]: u
    },
    s
  ), F = se(o) ? { children: o } : o, R = /* @__PURE__ */ L(
    "div",
    {
      ...m,
      id: $,
      role: "tooltip",
      className: z,
      ref: b,
      onTransitionEnd: G,
      children: [
        /* @__PURE__ */ i("div", { className: wn.pointer, ref: N }),
        /* @__PURE__ */ L("div", { className: wn.body, children: [
          o && /* @__PURE__ */ i(ao, { ...F }),
          r
        ] })
      ]
    }
  ), B = l.props["aria-describedby"], Y = Cn(l, {
    onMouseEnter: I,
    onMouseLeave: k,
    onFocus: P,
    onBlur: K,
    ref: T,
    "aria-describedby": B ? `${B} ${$}` : $
  });
  return _e(t, () => ({
    default: b.current
  })), /* @__PURE__ */ L(en, { children: [
    Y,
    y ? In(R, document.body) : null
  ] });
});
oo.displayName = "DDSTooltip";
const Zs = {
  lg: "lg",
  sm: "sm"
}, Wt = {
  rest: "rest",
  // File is selected but not uploaded, and is valid
  uploading: "uploading",
  // File is being uploaded
  success: "success",
  // File has been uploaded successfully
  error: "error"
  // File upload failed or file is invalid - see message along FileItem data
}, Ni = (e = {}) => Ze({ ...e, path: '<path d="M8.52 14.58l-1.46 1.42 6.52 6.34 18.42-18.22-1.48-1.48-16.96 16.84zM28.82 12.76c0.262 0.967 0.421 2.081 0.44 3.229l0 0.011c0 7.5-6.080 13.58-13.58 13.58s-13.58-6.080-13.58-13.58c0-7.5 6.080-13.58 13.58-13.58v0c2.748 0.004 5.302 0.832 7.429 2.251l-0.049-0.031 1.54-1.52c-2.477-1.752-5.559-2.8-8.886-2.8-0.012 0-0.024 0-0.036 0h0.002c-0.017-0-0.038-0-0.058-0-8.693 0-15.74 7.047-15.74 15.74s7.047 15.74 15.74 15.74c8.693 0 15.74-7.047 15.74-15.74 0-1.796-0.301-3.522-0.855-5.131l0.033 0.111-1.72 1.72z"/>' }), Ti = (e, t = 2) => {
  if (e <= 0)
    return "0 Bytes";
  const n = 1024, r = t < 0 ? 0 : t, s = ["Bytes", "KB", "MB", "GB", "TB", "PB"], a = Math.floor(Math.log(e) / Math.log(n));
  return `${parseFloat((e / Math.pow(n, a)).toFixed(r))} ${s[a]}`;
}, Yr = (e, t = 0, n = 2) => {
  if (n < 0 || e.length < t + n)
    return e;
  const r = e.length - t, s = Math.floor(r / 2), a = e.slice(0, s), o = e.slice(s + t);
  return `${a}...${o}`;
}, $i = 24, lo = (e) => {
  const { file: t, mergedLocalization: n, removeFile: r } = e, { customMessage: s, fileErrorMessage: a, hasError: o, id: l, name: c, size: m, state: u } = t, d = E(null), h = E(null), p = E(null), [y, _] = U(c);
  Q(() => {
    const w = d.current, D = h.current, C = p.current;
    if (!w || !D || !C)
      return;
    const x = () => {
      const g = w.offsetWidth, N = D.offsetWidth, $ = C.offsetWidth, T = g - N - $i;
      if ($ <= T) {
        _(c);
        return;
      }
      const [I, k] = c.split(".");
      let P = 4, K = Yr(I, P), G = $;
      const z = I.length - 4;
      for (; G > T && P <= z; )
        K = `${Yr(
          I,
          P
        )}.${k}`, C.textContent = K, G = C.offsetWidth, P++;
      C.textContent = c, _(K);
    }, b = new ResizeObserver(x);
    return b.observe(d.current), () => b.disconnect();
  }, [c]);
  const v = () => {
    const w = S(xe.base, Oe.item.feedbackIcon), D = () => {
      if (a) {
        if (Object.values(pr).includes(a)) {
          const C = a.split("**");
          return /* @__PURE__ */ L(en, { children: [
            /* @__PURE__ */ i("strong", { children: C[1] }),
            " ",
            C[2]
          ] });
        }
        return a;
      }
      if (s)
        return s;
      if (Object.values(pr).includes(n.fileErrorMessage)) {
        const C = n.fileErrorMessage.split("**");
        return /* @__PURE__ */ L(en, { children: [
          /* @__PURE__ */ i("strong", { children: C[1] }),
          " ",
          C[2]
        ] });
      }
      return n.fileErrorMessage;
    };
    return /* @__PURE__ */ L("div", { className: Oe.item.feedback, "aria-live": "polite", children: [
      u === Wt.rest && s && /* @__PURE__ */ i("span", { className: Oe.item.feedbackMessage, children: s }),
      u === Wt.error && /* @__PURE__ */ L("span", { className: Oe.item.feedbackMessage, children: [
        /* @__PURE__ */ i(
          "svg",
          {
            className: w,
            viewBox: "0 0 32 32",
            "aria-hidden": "true",
            focusable: "false",
            dangerouslySetInnerHTML: {
              __html: fn({ pathOnly: !0 })
            }
          }
        ),
        D()
      ] }),
      u === Wt.success && /* @__PURE__ */ L("span", { className: Oe.item.feedbackMessage, children: [
        /* @__PURE__ */ i(
          "svg",
          {
            className: w,
            viewBox: "0 0 32 32",
            "aria-hidden": "true",
            focusable: "false",
            dangerouslySetInnerHTML: {
              __html: Ni({ pathOnly: !0 })
            }
          }
        ),
        s || n.successMessage
      ] }),
      u === Wt.uploading && /* @__PURE__ */ L("span", { className: Oe.item.feedbackMessage, children: [
        /* @__PURE__ */ i(
          Pr,
          {
            size: "sm",
            className: Oe.item.feedbackIcon
          }
        ),
        s || n.uploadingMessage
      ] })
    ] });
  }, f = S(Oe.item.base, {
    [Oe.item.error]: o || u === Wt.error,
    [Oe.item.success]: !o && u === Wt.success,
    [Oe.item.uploading]: !o && u === Wt.uploading
  });
  return /* @__PURE__ */ L("li", { className: f, children: [
    /* @__PURE__ */ L("span", { className: Oe.item.text, children: [
      /* @__PURE__ */ L("span", { className: Oe.item.content, ref: d, children: [
        y !== c ? /* @__PURE__ */ i(
          oo,
          {
            trigger: /* @__PURE__ */ i("span", { className: Oe.item.name, "aria-label": c, children: y }),
            children: c
          }
        ) : /* @__PURE__ */ i("span", { className: Oe.item.name, "aria-label": c, children: y }),
        /* @__PURE__ */ i("span", { className: Oe.item.nameMeasurer, ref: p, children: c }),
        /* @__PURE__ */ i("span", { className: Oe.item.size, ref: h, children: Ti(m) })
      ] }),
      v()
    ] }),
    /* @__PURE__ */ i(
      "button",
      {
        className: Oe.item.close,
        "aria-label": n.srRemoveFileButton.replace("{fileName}", c),
        onClick: () => r(l),
        type: "button",
        children: /* @__PURE__ */ i(
          "svg",
          {
            className: "dds__icon",
            viewBox: "0 0 32 32",
            "aria-hidden": "true",
            focusable: "false",
            dangerouslySetInnerHTML: {
              __html: qn({ pathOnly: !0 })
            }
          }
        )
      }
    )
  ] });
};
lo.displayName = "DDSFileInputItem";
const Pi = (e = "") => !A.string(e) || e.trim() === "" ? [] : e.split(/[,;]+/).map((n) => n.trim()), Mi = (e, t) => {
  const { name: n } = e, s = `.${`${n}`.split(".").reverse()[0]}`;
  return t.includes(s);
}, Li = (e, t) => {
  const { type: n } = e, [r, s] = `${n || ""}`.split("/");
  return t.some((a) => {
    if (a.includes("/")) {
      const [l, c] = a.split("/");
      return l === r && (c === "*" || c.includes(s));
    }
    return a.includes(s);
  });
}, Ei = (e = {}) => Ze({ ...e, path: '<path d="M29.86 16v14h-27.72v-14h-2.14v16h32v-16zM14.94 4.36v20.12h2.14v-20.12l7.040 7.76 1.58-1.44-9.7-10.68-9.68 10.68 1.68 1.44z"/>' }), Fi = he((e, t) => {
  const {
    accept: n,
    className: r,
    errorMessage: s,
    helperText: a,
    id: o,
    inactive: l,
    label: c,
    localization: m,
    maxFileCount: u = qr.maxFileCount,
    maxFileSize: d = qr.maxFileSize,
    onChange: h = Dn,
    onErrorChange: p = Dn,
    onFilesChange: y = Dn,
    required: _,
    size: v = Zs.lg,
    ...f
  } = e, w = je(pr, m), [D, C] = U([]), [x, b] = U(!0), [g, N] = U(""), [$, T] = U(""), [I, k] = U(""), P = (X) => {
    const re = Pi(n), me = Li(X, re), ge = Mi(X, re);
    return re.length > 0 && (me || ge);
  }, K = (X) => X < d, G = ae(
    (X) => X >= u,
    [u]
  ), z = E(null), { id: F } = rt(o, void 0, Pe(Cs)), { id: R } = rt(
    !se(a) && a.id ? a.id : void 0,
    void 0,
    `${Pe(Cs)}-helper-text`
  ), { id: B } = rt(
    !se(s) && s.id ? s.id : void 0,
    void 0,
    `${Pe(Cs)}-error-message`
  ), { id: Y } = rt(
    !se(c) && c.id ? c.id : void 0,
    void 0,
    `${Pe(Cs)}-label`
  ), M = ae(
    ({ index: X, file: re, state: me, message: ge }) => {
      if (X === void 0 && !re) {
        fe.warn("The setFileState method need to receive index or file parameter.");
        return;
      }
      let De;
      if (X !== void 0 ? De = D[X] : re && (De = D.find(
        (Ce) => Ce.fileReference === re
      )), !De) {
        fe.warn(`No file found with index: ${X}.`);
        return;
      }
      if (De.hasError) {
        fe.warn("Files in error state cannot have the state changed.");
        return;
      }
      const J = D.map((Ce) => Ce.id === De.id ? { ...Ce, state: me, customMessage: ge } : Ce);
      C(J);
    },
    [D]
  );
  _e(t, () => ({ default: z.current, setFileState: M }), [M]);
  const ee = () => {
    if (!ke(c))
      return null;
    const X = se(c) ? {
      children: c,
      className: S(Oe.label)
    } : {
      ...c,
      className: S(Oe.label, c.className)
    };
    return /* @__PURE__ */ i(Tt, { ...X, id: Y, htmlFor: F, size: v });
  }, W = () => {
    if (!ke(a))
      return null;
    const X = se(a) ? { children: a } : a;
    return /* @__PURE__ */ i(hn, { id: R, ...X });
  }, q = (X) => {
    const re = X.find((me) => me.hasError);
    if (re) {
      const me = X.filter(
        (De) => De.componentErrorMessage === re.componentErrorMessage
      ), ge = re.componentErrorMessage.replace(
        "{fileNames}",
        me.map((De) => De.name).join(", ")
      );
      x ? (b(!1), N(re.componentErrorMessage), T(ge), p(ge)) : (g !== re.componentErrorMessage || ge !== $) && (N(re.componentErrorMessage), T(ge), p(ge));
    } else
      x || (b(!0), N(""), p(""));
  }, le = (X) => {
    let re = 0;
    return X.map((me) => {
      let ge, De, J = !1;
      return G(re) && (J = !0, ge = w.errorMessageMaxFileCount, De = w.fileErrorMessageMaxFileCount), J || K(me.size) || (J = !0, ge = w.errorMessageMaxFileSize, De = w.fileErrorMessageMaxFileSize), J || P(me.fileReference) || (J = !0, ge = w.errorMessageFileType, De = w.fileErrorMessageFileType), J || re++, {
        ...me,
        componentErrorMessage: ge,
        fileErrorMessage: De,
        hasError: J,
        state: J ? Wt.error : Wt.rest
      };
    });
  }, ye = (X) => X.reduce((re, me) => (me.hasError || re.push(me.fileReference), re), []), te = (X) => {
    if (!z.current)
      return;
    const re = new DataTransfer();
    X.forEach((me) => re.items.add(me)), z.current.files = re.files;
  }, V = (X) => {
    if (X.currentTarget.files) {
      const re = Array.from(X.currentTarget.files), me = [...D];
      re.forEach((J) => {
        const { name: Ce, size: Ie, type: pe } = J;
        me.push({
          fileReference: J,
          hasError: !1,
          id: Me(),
          name: Ce,
          size: Ie,
          state: Wt.rest,
          type: pe
        });
      });
      const ge = le(me), De = ye(ge);
      k(
        w.srFileAddedDescription.replace(
          "{fileName}",
          re.map((J) => J.name).join(", ")
        )
      ), q(ge), C(ge), te(De), y(De);
    }
    h(X);
  }, ie = () => /* @__PURE__ */ i(
    "input",
    {
      ...f,
      "aria-hidden": "true",
      className: Oe.control,
      disabled: l,
      id: F,
      onChange: V,
      ref: z,
      required: _,
      tabIndex: -1,
      type: "file"
    }
  ), Se = () => {
    z.current && z.current.click();
  }, Be = () => {
    const X = ke(a) && ke(s) ? `${R} ${s}` : ke(a) ? R : ke(s) ? B : void 0;
    return /* @__PURE__ */ L(
      gt,
      {
        "aria-describedby": X,
        className: Oe.button,
        inactive: l,
        kind: "secondary",
        onClick: Se,
        size: v === Zs.lg ? "md" : "sm",
        type: "button",
        children: [
          /* @__PURE__ */ i(
            "svg",
            {
              className: Oe.buttonIcon,
              viewBox: "0 0 32 32",
              "aria-hidden": "true",
              focusable: "false",
              dangerouslySetInnerHTML: { __html: Ei({ pathOnly: !0 }) }
            }
          ),
          w.browseButtonLabel
        ]
      }
    );
  }, we = () => {
    if (!ke(s))
      return null;
    const X = se(s) ? { children: s } : s;
    return /* @__PURE__ */ i(Bt, { id: B, ...X, hasIcon: !0 });
  }, Te = (X) => {
    const re = D.find(
      (J) => J.id === X
    );
    if (!re)
      return;
    const me = D.filter(
      (J) => J.id !== re.id
    );
    k(
      w.srFileRemovedDescription.replace("{fileName}", re.name)
    );
    const ge = le(me), De = ye(ge);
    q(ge), C(ge), te(De), y(De);
  }, be = () => /* @__PURE__ */ i("ul", { className: Oe.list, "aria-live": "polite", children: D.map((X) => /* @__PURE__ */ i(
    lo,
    {
      file: X,
      removeFile: Te,
      mergedLocalization: w
    },
    `${F}-item-${X.id}`
  )) }), ne = () => /* @__PURE__ */ i("div", { "aria-live": "assertive", className: Oe.srOnly, children: I }), ce = S(
    Oe.base,
    {
      [Oe.size.sm]: v === Zs.sm
    },
    r
  );
  return /* @__PURE__ */ L(
    "div",
    {
      className: ce,
      role: "group",
      "aria-labelledby": ke(c) ? Y : void 0,
      "aria-invalid": ke(s),
      "aria-required": _,
      children: [
        ee(),
        W(),
        ie(),
        Be(),
        we(),
        be(),
        ne()
      ]
    }
  );
});
Fi.displayName = "DDSFileInput";
const Ri = {
  base: "dds__footnote",
  styleSelected: "dds__footnote--selected",
  styleTitle: "dds__footnote__title"
}, zi = {
  srLabel: "Footnotes"
}, Gr = {
  ...Ri,
  srOnly: "dds__footnote--sr-only"
}, Bi = he((e, t) => {
  const { children: n, localization: r, className: s, ...a } = e, o = E(null);
  _e(t, () => ({
    default: o.current
  }));
  const l = je(zi, r), c = S(Gr.base, s);
  return /* @__PURE__ */ L("div", { ...a, className: c, ref: o, children: [
    /* @__PURE__ */ i("span", { className: Gr.srOnly, children: l == null ? void 0 : l.srLabel }),
    n
  ] });
});
Bi.displayName = "DDSFootnote";
const io = "Text Input", Rs = {
  sm: "sm",
  lg: "lg"
}, hr = {
  text: "text",
  url: "url",
  email: "email",
  password: "password",
  search: "search",
  tel: "tel"
}, nt = {
  size: {
    lg: "",
    sm: "dds__input-text__container--sm"
  },
  icon: {
    start: "dds__input-text__icon--start",
    end: "dds__input-text__icon--end"
  },
  isInvalid: "dds__is--invalid",
  errorIcon: "dds__field__icon--invalid",
  container: "dds__input-text__container",
  wrapper: "dds__input-text__wrapper",
  control: "dds__input-text",
  hasIcon: "dds__has__icon--start",
  helperText: "dds__input-text__helper",
  errorText: "dds__invalid-feedback",
  withButton: "dds__input-text__wrapper--button"
}, co = he((e, t) => {
  const {
    className: n,
    size: r = Rs.lg,
    errorMessage: s,
    icon: a,
    id: o,
    inactive: l,
    helperText: c,
    label: m,
    required: u,
    type: d = hr.text,
    button: h,
    ...p
  } = e, y = E(null), { id: _, errorMessageId: v, helperTextId: f, labelId: w } = rt(
    o,
    [
      { key: "errorMessageId", id: "error-message" },
      { key: "helperTextId", id: "helper-text" },
      { key: "labelId", id: "label" }
    ],
    Pe(io)
  );
  _e(t, () => ({
    default: y.current,
    input: y.current
  }));
  const D = () => {
    if (!ke(s))
      return null;
    const k = se(s) ? { children: s } : s;
    return /* @__PURE__ */ i(Bt, { id: v, ...k });
  }, C = () => {
    if (!ke(c) || ke(s))
      return null;
    const k = se(c) ? { children: c } : c;
    return /* @__PURE__ */ i(hn, { id: f, ...k });
  }, x = () => {
    if (!a)
      return null;
    const k = se(a) ? { name: a } : a, P = S(nt.icon.start, k.className);
    return /* @__PURE__ */ i(mt, { ...k, className: P });
  }, b = () => {
    if (!ke(s))
      return null;
    const k = S(
      xe.base,
      nt.icon.end,
      nt.errorIcon
    );
    return /* @__PURE__ */ i(
      "svg",
      {
        className: k,
        viewBox: "0 0 32 32",
        "aria-hidden": "true",
        focusable: "false",
        dangerouslySetInnerHTML: { __html: fn({ pathOnly: !0 }) }
      }
    );
  }, g = () => {
    if (!ke(m))
      return null;
    const k = se(m) ? { children: m } : m;
    return /* @__PURE__ */ i(Tt, { id: w, htmlFor: _, ...k });
  }, N = () => {
    if (!h)
      return null;
    const k = se(h) ? { children: h } : h;
    return /* @__PURE__ */ i(gt, { ...k, size: r });
  }, $ = S(
    nt.control,
    {
      [nt.hasIcon]: a
    },
    n
  ), T = S(nt.wrapper, {
    [nt.withButton]: h
  }), I = S(nt.container, {
    [`${nt.container}--${r}`]: r !== Rs.lg,
    [nt.isInvalid]: s
  });
  return /* @__PURE__ */ L("div", { className: I, children: [
    g(),
    /* @__PURE__ */ L("div", { className: T, children: [
      /* @__PURE__ */ L("div", { className: "dds__input-text__input-wrapper", children: [
        x(),
        /* @__PURE__ */ i(
          "input",
          {
            ...p,
            "aria-describedby": ke(s) ? v : ke(c) ? f : void 0,
            "aria-labelledby": ke(m) ? w : void 0,
            "aria-invalid": !!s,
            "aria-required": u,
            "aria-disabled": l,
            className: $,
            disabled: l,
            id: _,
            ref: y,
            required: u,
            type: d
          }
        ),
        b()
      ] }),
      N()
    ] }),
    C(),
    D()
  ] });
});
co.displayName = "DDSInput";
const Zr = {
  action: "dds__input__action",
  switchButton: "dds__input__action--switch",
  validated: "dds__password-input--validated",
  passwordInput: "dds__input-text",
  errorIcon: "dds__input-text__icon--end"
}, Xr = {
  showLabel: "Show",
  hideLabel: "Hide",
  srShowTitle: "Show Password",
  srHideTitle: "Hide Password"
}, Oi = he(
  (e, t) => {
    const {
      className: n,
      size: r = Rs.lg,
      errorMessage: s,
      id: a,
      inactive: o,
      helperText: l,
      label: c,
      required: m,
      localization: u = Xr,
      ...d
    } = e, h = E(null), { id: p, errorMessageId: y, helperTextId: _, labelId: v } = rt(
      a,
      [
        { key: "errorMessageId", id: "error-message" },
        { key: "helperTextId", id: "helper-text" },
        { key: "labelId", id: "label" }
      ],
      Pe(io)
    ), f = je(Xr, u);
    _e(t, () => ({
      default: h.current
    }));
    const w = () => {
      if (!ke(s))
        return null;
      const P = se(s) ? { children: s } : s;
      return /* @__PURE__ */ i(Bt, { id: y, ...P });
    }, D = () => {
      if (!ke(l) || ke(s))
        return null;
      const P = se(l) ? { children: l } : l;
      return /* @__PURE__ */ i(hn, { id: _, ...P });
    }, C = () => {
      if (!ke(s))
        return null;
      const P = S(
        xe.base,
        nt.icon.end,
        nt.errorIcon
      );
      return /* @__PURE__ */ i(
        "svg",
        {
          className: P,
          viewBox: "0 0 32 32",
          "aria-hidden": "true",
          focusable: "false",
          dangerouslySetInnerHTML: { __html: fn({ pathOnly: !0 }) }
        }
      );
    }, x = () => {
      if (!ke(c))
        return null;
      const P = se(c) ? { children: c } : c;
      return /* @__PURE__ */ i(Tt, { id: v, htmlFor: p, ...P });
    }, b = S(nt.control, n), g = S(nt.wrapper), N = S(nt.container, {
      [`${nt.container}--${r}`]: r !== Rs.lg,
      [nt.isInvalid]: s
    }), $ = S(
      Zr.action,
      Zr.switchButton
    ), [T, I] = U(!1), k = () => {
      I(!T);
    };
    return /* @__PURE__ */ L("div", { className: N, children: [
      x(),
      /* @__PURE__ */ i(
        "button",
        {
          type: "button",
          className: $,
          title: T ? f.srHideTitle : f.srShowTitle,
          disabled: o,
          onClick: k,
          children: T ? f.hideLabel : f.showLabel
        }
      ),
      /* @__PURE__ */ L("div", { className: g, children: [
        /* @__PURE__ */ i(
          "input",
          {
            ...d,
            "aria-describedby": ke(s) ? y : ke(l) ? _ : void 0,
            "aria-labelledby": ke(c) ? v : void 0,
            "aria-invalid": !!s,
            "aria-required": m,
            "aria-disabled": o,
            className: b,
            disabled: o,
            id: p,
            ref: h,
            required: m,
            type: T ? hr.text : hr.password
          }
        ),
        C(),
        D(),
        w()
      ] })
    ] });
  }
);
Oi.displayName = "DDSInputPassword";
const Ss = {
  basic: "dds__link",
  standalone: "dds__link--standalone",
  large: "dds__link--lg",
  small: "dds__link--sm",
  iconStart: "dds__link__icon--start",
  iconEnd: "dds__link__icon--end"
}, as = {
  start: "start",
  end: "end"
}, Jr = {
  inline: "inline",
  standalone: "standalone"
}, Ai = he((e, t) => {
  const {
    children: n,
    className: r,
    icon: s,
    iconPlacement: a = as.start,
    kind: o = Jr.inline,
    ...l
  } = e, c = E(null);
  _e(t, () => ({
    anchor: c.current,
    default: c.current
  }));
  const m = S(
    {
      [Ss.basic]: !0,
      [Ss.standalone]: o !== Jr.inline
    },
    r
  ), u = () => {
    if (!s)
      return null;
    const d = S({
      [Ss.iconStart]: a === as.start,
      [Ss.iconEnd]: a === as.end
    });
    if (A.string(s))
      return /* @__PURE__ */ i(mt, { name: s, className: d });
    const h = S(d, s.className);
    return /* @__PURE__ */ i(mt, { ...s, className: h });
  };
  return /* @__PURE__ */ L("a", { ...l, className: m, ref: c, children: [
    a === as.start && u(),
    n,
    a === as.end && u()
  ] });
});
Ai.displayName = "DDSLink";
const Qr = {
  base: "dds__list",
  unstyled: "dds__list--unstyled"
}, Xs = {
  ordered: "ordered",
  unordered: "unordered",
  unstyled: "unstyled"
}, Hi = he((e, t) => {
  const { children: n, className: r, kind: s = Xs.unordered, ...a } = e, o = E(null);
  _e(t, () => ({
    default: o.current
  }));
  const l = s === Xs.ordered, c = S(
    Qr.base,
    {
      [Qr.unstyled]: s === Xs.unstyled
    },
    r
  );
  return l ? /* @__PURE__ */ i("ol", { ...a, ref: o, className: c, children: n }) : /* @__PURE__ */ i("ul", { ...a, ref: o, className: c, children: n });
});
Hi.displayName = "DDSList";
const Ki = he((e, t) => {
  const { children: n, ...r } = e, s = E(null);
  return _e(t, () => ({
    default: s.current
  })), /* @__PURE__ */ i("li", { ...r, ref: s, children: n });
});
Ki.displayName = "DDSListItem";
const bt = {
  messageBar: {
    base: "dds__message-bar",
    alignment: "dds__message-bar__content--center",
    content: "dds__message-bar__content",
    icon: "dds__message-bar__icon",
    global: "dds__message-bar--global",
    globalContainer: "dds__message-bar--global__container",
    success: "dds__message-bar--success",
    warning: "dds__message-bar--warning",
    error: "dds__message-bar--error",
    hide: "dds__message-bar--hide",
    actionBlock: "dds__action-block"
  },
  activeTimer: "dds__message-bar--timer-active",
  closeButton: "dds__message-bar__dismiss",
  closeButtonIcon: "dds__message-bar__dismiss-icon",
  hasTimer: "dds__message-bar--timer",
  timerButton: "dds__message-bar__dismiss__timer",
  dismissTimer: "dds__message-bar__timer",
  dismissTimerCircle: "dds__message-bar__timer-circle",
  styleShowing: "dds__showing",
  styleHiding: "dds__hiding"
}, Vi = {
  srCloseButton: "dismiss message"
}, Is = {
  informative: "informative",
  success: "success",
  warning: "warning",
  error: "error"
}, ea = {
  contextual: "contextual",
  global: "global"
}, ta = {
  start: "start",
  center: "center"
}, Wi = he(
  (e, t) => {
    const {
      alignment: n = ta.start,
      children: r,
      className: s,
      color: a = Is.informative,
      icon: o,
      id: l,
      dismissible: c = !0,
      kind: m = ea.contextual,
      localization: u,
      onDismissClick: d = Dn,
      onDismissTimerEnd: h = Dn,
      timer: p = 0,
      timerPaused: y = !1,
      title: _,
      ...v
    } = e, f = je(Vi, u), w = ve(() => l || Me().toString(), [l]), D = `${w}-title`, C = `${w}-content`, x = E(null), b = E(null), [g, N] = U(!1);
    Q(() => {
      !p || !b.current || (b.current.style.animation = `${p}s linear 0s 1 normal none running dds__message-bar-timer-animation`, (y || g) && (b.current.style.animationPlayState = "paused"));
    }, [g, p, y]), _e(t, () => ({
      default: x.current
    }));
    const $ = () => {
      const z = () => {
        h();
      };
      return /* @__PURE__ */ i("svg", { className: bt.dismissTimer, children: /* @__PURE__ */ i(
        "circle",
        {
          className: bt.dismissTimerCircle,
          cx: 13,
          cy: 13,
          r: 12,
          onAnimationEnd: z,
          ref: b
        }
      ) });
    }, T = () => {
      N(!1);
    }, I = () => {
      N(!0);
    }, k = () => {
      if (!c)
        return null;
      const z = S(bt.closeButton, {
        [bt.timerButton]: p
      }), F = S(
        xe.base,
        bt.closeButtonIcon
      );
      return /* @__PURE__ */ L(
        "button",
        {
          className: z,
          type: "button",
          "aria-label": f.srCloseButton,
          onClick: d,
          onBlur: T,
          onFocus: I,
          onMouseEnter: I,
          onMouseLeave: T,
          children: [
            /* @__PURE__ */ i(
              "svg",
              {
                className: F,
                viewBox: "0 0 32 32",
                "aria-hidden": "true",
                focusable: "false",
                dangerouslySetInnerHTML: { __html: qn({ pathOnly: !0 }) }
              }
            ),
            p && p > 0 ? $() : null
          ]
        }
      );
    }, P = () => _ ? /* @__PURE__ */ i("span", { id: D, className: "dds__message-bar__title", children: _ }) : null, K = S(
      bt.messageBar.base,
      {
        [bt.messageBar.error]: a === Is.error,
        [bt.messageBar.success]: a === Is.success,
        [bt.messageBar.warning]: a === Is.warning,
        [bt.hasTimer]: p,
        [bt.messageBar.global]: m === ea.global
      },
      s
    ), G = S(bt.messageBar.content, {
      [bt.messageBar.alignment]: n === ta.center
    });
    return /* @__PURE__ */ L(
      "div",
      {
        ...v,
        id: l,
        className: K,
        role: "alert",
        "aria-describedby": C,
        "aria-labelledby": _ ? D : void 0,
        ref: x,
        children: [
          Yt({ icon: o, className: bt.messageBar.icon }),
          /* @__PURE__ */ L("div", { id: C, className: G, children: [
            P(),
            r
          ] }),
          k()
        ]
      }
    );
  }
);
Wi.displayName = "DDSMessageBar";
const Ui = {
  md: "md",
  lg: "lg"
}, Et = {
  basic: "dds__modal",
  title: "dds__modal__title",
  content: "dds__modal__content",
  body: "dds__modal__body",
  footer: "dds__modal__footer",
  header: "dds__modal__header",
  large: "dds__modal--lg",
  show: "dds__modal--show",
  closeButton: "dds__modal__button--close",
  overflowVisible: "dds__modal--overflow-visible",
  overlay: {
    overflowHidden: "dds__modal__overlay--overflow-hidden"
  }
}, uo = (e) => {
  const { children: t, className: n, headingLevel: r = "h2", ...s } = e, a = r, o = S(Et.title, n);
  return /* @__PURE__ */ i(a, { ...s, className: o, children: t });
};
uo.displayName = "DDSModalTitle";
const ji = he((e, t) => {
  const {
    children: n,
    className: r,
    footer: s,
    localization: a = { srCloseLabel: "Close dialog" },
    open: o = !1,
    onClose: l = () => null,
    onKeyDown: c = () => null,
    size: m,
    title: u,
    unmountOnClose: d = !0,
    ...h
  } = e, p = E(null);
  _e(t, () => ({
    default: p.current
  }));
  const [y, _] = U(!1), v = E(null), f = E(null), w = E(null), D = E(null), C = E(Me()).current, x = u ? `dds-notification-title-${C}` : void 0;
  Q(() => {
    o ? _(!0) : d && _(!1);
  }, [o, d]), Q(() => (y && o && (N(!0), b(), w.current.focus(), D.current = jn(f.current)), o || (N(!1), g()), () => {
    N(!1), D.current && D.current.dispose();
  }), [y, o]);
  const b = () => {
    v.current = document.activeElement;
  }, g = () => {
    var z;
    (z = v.current) != null && z.focus && v.current.focus();
  }, N = (z) => {
    z ? document.body.classList.add(Et.overlay.overflowHidden) : document.body.classList.remove(Et.overlay.overflowHidden);
  }, $ = (z) => {
    switch (z.key) {
      case "Escape":
        l();
        break;
    }
    c(z);
  }, T = () => {
    const z = se(u) ? { children: u } : u;
    return z.id = x, /* @__PURE__ */ L("div", { className: Et.header, children: [
      /* @__PURE__ */ i(
        "button",
        {
          "aria-label": a.srCloseLabel,
          className: Et.closeButton,
          dangerouslySetInnerHTML: { __html: qn() },
          onClick: l,
          ref: w
        }
      ),
      u && /* @__PURE__ */ i(uo, { ...z })
    ] });
  }, I = () => /* @__PURE__ */ i("div", { className: Et.body, children: n }), k = () => s ? /* @__PURE__ */ i("div", { className: Et.footer, children: s }) : null, P = S(
    Et.basic,
    {
      [Et.show]: o,
      [Et.large]: m === Ui.lg
    },
    r
  ), K = S(
    dn.default,
    dn.absolute
  ), G = /* @__PURE__ */ L(
    "div",
    {
      ...h,
      role: "dialog",
      "aria-describedby": x,
      "aria-modal": "true",
      className: P,
      onKeyDown: $,
      ref: p,
      children: [
        /* @__PURE__ */ i("div", { className: K }),
        /* @__PURE__ */ L("div", { className: Et.content, ref: f, children: [
          T(),
          I(),
          k()
        ] })
      ]
    }
  );
  return y ? In(G, document.body) : null;
});
ji.displayName = "DDSModal";
const qi = "Notification", Yi = {
  srCloseLabel: "Dismiss notification",
  srNotificationsLabel: "Notifications"
}, mo = {
  wrapper: "dds__notification__wrapper",
  base: "dds__notification",
  body: "dds__notification__body",
  header: "dds__notification__header",
  headerTitle: "dds__notification__header-title",
  message: "dds__notification__message",
  footer: "dds__notification__footer",
  icon: "dds__notification__icon",
  closeButton: "dds__notification__close-button",
  closeButtonIcon: "dds__notification__close-button__icon",
  timeStamp: "dds__notification__time-stamp",
  show: "dds__show"
}, Mt = {
  ...mo,
  srOnly: "dds__notification--sr-only"
}, Gi = {
  srCloseLabel: Yi.srCloseLabel
}, po = he(
  (e, t) => {
    const {
      id: n,
      onCloseEnd: r = Dn,
      children: s,
      header: a,
      localization: o,
      timeStamp: l,
      footer: c,
      className: m,
      closeIcon: u = !0,
      icon: d,
      ...h
    } = e, p = je(Gi, o), y = E(null), [_, v] = U(!0), { id: f, titleId: w } = rt(
      n,
      [{ key: "titleId", id: "title" }],
      Pe(qi)
    );
    _e(t, () => ({
      default: y.current,
      close: N
    }));
    const D = S(Mt.base, m), C = (P) => {
      P.animationName === "slideFadeOut" && r(f);
    }, x = S(
      Xe.base,
      Xe.kinds.tertiary,
      Mt.closeButton
    ), b = S(Mt.icon), g = () => d ? A.string(d) ? /* @__PURE__ */ i(mt, { name: d, className: b }) : /* @__PURE__ */ i(mt, { ...d, className: b }) : null, N = () => {
      v(!1);
    }, $ = () => u && /* @__PURE__ */ i(
      "button",
      {
        onClick: N,
        "aria-labelledby": w,
        className: x,
        dangerouslySetInnerHTML: {
          __html: qn({ class: Mt.closeButtonIcon })
        }
      }
    ), T = () => (!!a || u) && /* @__PURE__ */ L("div", { id: w, className: Mt.header, children: [
      /* @__PURE__ */ L("span", { className: Mt.srOnly, children: [
        " ",
        p.srCloseLabel,
        " "
      ] }),
      /* @__PURE__ */ i("span", { className: Mt.headerTitle, children: a }),
      u && $()
    ] }), I = () => l && /* @__PURE__ */ i("div", { className: Mt.timeStamp, children: l }), k = () => c && /* @__PURE__ */ i("div", { className: Mt.footer, children: c });
    return /* @__PURE__ */ L(
      "div",
      {
        ...h,
        id: f,
        role: "alert",
        "aria-live": "polite",
        "aria-hidden": _ ? "false" : "true",
        "aria-atomic": "true",
        className: D,
        ref: y,
        onAnimationEnd: C,
        children: [
          g(),
          /* @__PURE__ */ L("div", { className: Mt.body, children: [
            T(),
            /* @__PURE__ */ i("p", { className: Mt.message, children: s }),
            I(),
            k()
          ] })
        ]
      }
    );
  }
);
po.displayName = "DDSNotification";
const fo = ct(null), Kd = () => {
  const e = dt(fo);
  if (!e)
    throw new Error("useNotification must be used within a DDSNotificationProvider");
  return e;
}, Zi = {
  srNotificationsLabel: "Notifications"
}, ho = he((e, t) => {
  const { children: n, localization: r } = e, s = E(null);
  _e(t, () => ({
    default: s.current
  }));
  const a = S(mo.wrapper);
  return In(
    /* @__PURE__ */ i(
      "div",
      {
        role: "region",
        "aria-label": r == null ? void 0 : r.srNotificationsLabel,
        ref: s,
        className: a,
        children: n
      }
    ),
    document.body
  );
});
ho.displayName = "DDSNotificationWrapper";
const Vd = ({ children: e, localization: t }) => {
  const n = je(Zi, t), [r, s] = U([]), a = E(null), o = ae((d) => {
    s((h) => [d, ...h]);
  }, []), l = ae(
    (d) => {
      var p, y;
      const h = (y = (p = a.current) == null ? void 0 : p.default) == null ? void 0 : y.querySelector(`[id="${d}"]`);
      h && h.setAttribute("aria-hidden", "true");
    },
    [a]
  ), c = ae(() => {
    var h, p;
    Array.from(
      ((p = (h = a.current) == null ? void 0 : h.default) == null ? void 0 : p.querySelectorAll(".dds__notification")) || []
    ).forEach((y) => {
      y.setAttribute("aria-hidden", "true");
    });
  }, [a]), m = ae(
    (d) => (h) => {
      s((p) => p.filter((y) => y.id !== d.id)), typeof d.onCloseEnd == "function" && d.onCloseEnd(h);
    },
    []
  ), u = ve(
    () => ({
      addNotification: o,
      removeNotification: l,
      removeAll: c
    }),
    [o, l, c]
  );
  return /* @__PURE__ */ L(fo.Provider, { value: u, children: [
    e,
    /* @__PURE__ */ i(ho, { localization: n, ref: a, children: r.map((d) => /* @__PURE__ */ i(
      po,
      {
        closeIcon: d.closeIcon === void 0 ? !0 : d.closeIcon,
        footer: d.footer,
        header: d.header,
        icon: d.icon,
        id: d.id,
        localization: d.localization,
        onCloseEnd: m(d),
        timeStamp: d.timeStamp,
        children: d.children
      },
      d.id
    )) })
  ] });
}, na = {
  document: "document",
  parent: "parent"
}, Xi = he((e, t) => {
  const {
    children: n,
    className: r,
    kind: s = Fs.transparent,
    scrollable: a = !1,
    open: o = !1,
    cover: l = na.document,
    ...c
  } = e, m = E(null);
  _e(t, () => ({
    default: m.current
  }));
  const u = S(
    dn.default,
    {
      [dn.blur]: s === Fs.blurred,
      [dn.absolute]: l === na.parent
    },
    r
  ), d = ae(() => {
    o && !a ? document.body.classList.add(dn.overflow) : document.body.classList.remove(dn.overflow);
  }, [o, a]);
  return Q(() => (d(), () => document.body.classList.remove(dn.overflow)), [d]), /* @__PURE__ */ i("div", { ...c, ref: m, className: u, "aria-hidden": !o, children: n });
});
Xi.displayName = "DDSOverlay";
const Ji = "Pagination", Qi = {
  currentPage: 1,
  totalItems: 0,
  ariaCurrentPageDescription: "Navigate to page from 1 to {totalPages}"
}, sa = {
  nextPage: "Next",
  prevPage: "Previous",
  items: "items",
  itemsPerPage: "Items per page",
  label: "Pagination",
  page: "Page",
  preposition: "of",
  /** @deprecated see https://confluence.dell.com/display/DDSYS/%5BARD%5D+Pagination */
  srInputDescription: Qi.ariaCurrentPageDescription,
  srNextPage: "Next page",
  srPrevPage: "Previous page",
  srLastPage: "Last page",
  srFirstPage: "First page"
}, ec = {
  pagination: {
    base: "dds__pagination",
    width1024: "dds__pagination--width-1024",
    width768: "dds__pagination--width-768",
    width640: "dds__pagination--width-640",
    width480: "dds__pagination--width-480",
    width360: "dds__pagination--width-360"
  },
  summary: "dds__pagination__summary",
  perPageLabel: "dds__pagination__per-page-label",
  perPageSelect: "dds__pagination__per-page-select",
  range: "dds__pagination__range",
  rangeStart: "dds__pagination__range-start",
  rangeEnd: "dds__pagination__range-end",
  rangeTotal: "dds__pagination__range-total",
  rangeTotalLabel: "dds__pagination__range-total-label",
  nav: "dds__pagination__nav",
  firstPage: "dds__pagination__first-page",
  prevPage: "dds__pagination__prev-page",
  prevPageLabel: "dds__pagination__prev-page-label",
  prevPageIcon: "dds__pagination__prev-page__icon",
  pageRange: "dds__pagination__page-range",
  pageRangeLabel: "dds__pagination__page-range-label",
  pageRangeCurrentWrapper: "dds__pagination__page-range-current-wrapper",
  pageRangeCurrent: {
    base: "dds__pagination__page-range-current",
    wide: "dds__pagination__page-range-current--wide",
    wider: "dds__pagination__page-range-current--wider"
  },
  pageRangeTotalLabel: "dds__pagination__page-range-total-label",
  pageRangeTotal: "dds__pagination__page-range-total",
  nextPage: "dds__pagination__next-page",
  nextPageLabel: "dds__pagination__next-page-label",
  nextPageIcon: "dds__pagination__next-page__icon",
  lastPage: "dds__pagination__last-page"
}, Fe = {
  ...ec,
  srOnly: "dds__pagination--sr-only"
}, tc = (e = {}) => Ze({ ...e, path: '<path d="M7.64 16l16.72 16v-32zM22.22 27l-11.5-11 11.5-11z"/>' }), nc = (e = {}) => Ze({ ...e, path: '<path d="M7.64 0v32l16.72-16zM9.78 5l11.5 11-11.5 11z"/>' }), sc = (e = {}) => Ze({ ...e, path: '<path d="M23.060 0v15.56l-16.26-15.56v32l16.26-15.56v15.56h2.14v-32zM8.94 27v-22l11.5 11z"/>' }), rc = (e = {}) => Ze({ ...e, path: '<path d="M25.2 0l-16.26 15.56v-15.56h-2.14v32h2.14v-15.56l16.26 15.56v-32zM23.060 27l-11.5-11 11.5-11z"/>' }), ac = he(
  (e, t) => {
    const {
      id: n,
      localization: r = sa,
      pageSizeOptions: s = [10, 20, 30],
      totalItems: a
    } = e, o = je(sa, r), {
      items: l,
      itemsPerPage: c,
      label: m,
      nextPage: u,
      page: d,
      preposition: h,
      prevPage: p,
      srFirstPage: y,
      srLastPage: _,
      srNextPage: v,
      srPrevPage: f
    } = o, w = Pe(Ji), [D, C] = Nt(
      e.pageSize,
      e.onPageSizeChange,
      e.defaultPageSize,
      s[0],
      ["pageSize", "onPageSizeChange", "defaultPageSize"]
    ), b = ((J, Ce) => Math.max(1, Math.ceil(J / Ce)))(a, D), [g, N] = Nt(
      e.currentPage,
      e.onPageChange,
      e.defaultCurrentPage,
      1,
      ["currentPage", "onPageChange", "defaultCurrentPage"]
    ), [$, T] = U(!1), [I, k] = U(""), [P, K] = U(""), G = E(null), z = E(Me()).current, F = n || `${w}-${z}`, R = `${w}-items-per-page-selector-${z}`, B = `${w}-page-range-selector-${z}`;
    _e(
      t,
      () => ({
        currentPage: g,
        default: G.current,
        pageSize: D,
        pagination: G.current
      }),
      [g, D]
    ), Q(() => {
      const J = new ResizeObserver(ee);
      return J.observe(G.current), () => J.disconnect();
    }, []);
    const Y = ae(
      (J) => isNaN(J) ? g : J > b ? b : J < 1 ? 1 : J,
      [g, b]
    ), M = ae(
      (J) => {
        const Ce = Y(J);
        Ce !== g && N(Ce);
      },
      [g, Y, N]
    );
    Q(() => {
      if (!s.includes(D)) {
        fe.warn(
          `The pageSize or defaultPageSize prop provided (${D}) must be one of the following: ${s.join(
            ", "
          )}. Using the default value of ${s[0]} instead.`
        ), C(s[0]);
        return;
      }
      g > b && (fe.warn(
        `The currentPage={${g}} is greater than the total number of pages (${b}). Using the last page instead.`
      ), M(b)), g < 1 && (fe.warn(
        `The currentPage={${g}} is less than 1. Using the first page instead.`
      ), M(1));
    }, [g, M, C, D, s, b]);
    const ee = Sn(() => {
      if (!G.current)
        return;
      const J = G.current.offsetWidth;
      let Ce = "";
      J < 360 ? Ce = Fe.pagination.width360 : J < 480 ? Ce = Fe.pagination.width480 : J < 640 ? Ce = Fe.pagination.width640 : J < 768 ? Ce = Fe.pagination.width768 : J < 1024 && (Ce = Fe.pagination.width1024), K(Ce);
    }, 100), W = (J) => C(parseInt(J.target.value)), q = () => M(g + 1), le = () => M(g - 1), ye = () => M(b), te = () => M(1), V = (J) => {
      M(parseInt(J.target.value)), T(!1);
    }, ie = (J) => k(J.target.value), Se = () => {
      k(g.toString()), T(!0);
    }, Be = (J) => {
      const Ce = J.target;
      if (J.key === "Enter") {
        const Ie = Y(parseInt(Ce.value));
        M(Ie), k(Ie.toString());
      }
    }, we = () => /* @__PURE__ */ i(
      gt,
      {
        "aria-label": y,
        className: Fe.firstPage,
        iconOnly: !0,
        inactive: g === 1,
        kind: "tertiary",
        onClick: te,
        size: "sm",
        children: /* @__PURE__ */ i(
          "svg",
          {
            className: xe.base,
            viewBox: "0 0 32 32",
            "aria-hidden": "true",
            focusable: "false",
            dangerouslySetInnerHTML: { __html: rc({ pathOnly: !0 }) }
          }
        )
      }
    ), Te = () => {
      const J = S(
        xe.base,
        Xe.withIcon.start,
        Fe.prevPageIcon
      ), Ce = S(Fe.prevPage, {
        [Xe.withIcon.only]: P !== Fe.pagination.width1024
      });
      return /* @__PURE__ */ L(
        gt,
        {
          "aria-label": f,
          className: Ce,
          inactive: g === 1,
          kind: "tertiary",
          onClick: le,
          size: "sm",
          children: [
            /* @__PURE__ */ i(
              "svg",
              {
                className: J,
                viewBox: "0 0 32 32",
                "aria-hidden": "true",
                focusable: "false",
                dangerouslySetInnerHTML: { __html: tc({ pathOnly: !0 }) }
              }
            ),
            /* @__PURE__ */ i("span", { className: Fe.prevPageLabel, children: p })
          ]
        }
      );
    }, be = () => /* @__PURE__ */ L("div", { className: Fe.pageRange, children: [
      /* @__PURE__ */ i("label", { className: Fe.pageRangeLabel, htmlFor: B, children: d }),
      /* @__PURE__ */ i(
        co,
        {
          className: Fe.pageRangeCurrent.base,
          id: B,
          onBlur: V,
          onChange: ie,
          onFocus: Se,
          onKeyDown: Be,
          size: "sm",
          value: $ ? I : g
        }
      ),
      /* @__PURE__ */ L("div", { className: Fe.pageRangeTotalLabel, children: [
        h,
        " ",
        /* @__PURE__ */ i("span", { className: Fe.pageRangeTotal, children: b })
      ] })
    ] }), ne = () => {
      const J = S(
        xe.base,
        Xe.withIcon.end,
        Fe.nextPageIcon
      ), Ce = S(Fe.nextPage, {
        [Xe.withIcon.only]: P !== Fe.pagination.width1024
      });
      return /* @__PURE__ */ L(
        gt,
        {
          "aria-label": v,
          className: Ce,
          inactive: g === b,
          kind: "tertiary",
          onClick: q,
          size: "sm",
          children: [
            /* @__PURE__ */ i("span", { className: Fe.nextPageLabel, children: u }),
            /* @__PURE__ */ i(
              "svg",
              {
                className: J,
                viewBox: "0 0 32 32",
                "aria-hidden": "true",
                focusable: "false",
                dangerouslySetInnerHTML: { __html: nc({ pathOnly: !0 }) }
              }
            )
          ]
        }
      );
    }, ce = () => /* @__PURE__ */ i(
      gt,
      {
        "aria-label": _,
        className: Fe.lastPage,
        iconOnly: !0,
        inactive: g === b,
        kind: "tertiary",
        onClick: ye,
        size: "sm",
        children: /* @__PURE__ */ i(
          "svg",
          {
            className: xe.base,
            viewBox: "0 0 32 32",
            "aria-hidden": "true",
            focusable: "false",
            dangerouslySetInnerHTML: { __html: sc({ pathOnly: !0 }) }
          }
        )
      }
    ), X = () => /* @__PURE__ */ L("div", { className: Fe.nav, children: [
      we(),
      Te(),
      be(),
      ne(),
      ce()
    ] }), re = () => /* @__PURE__ */ L(en, { children: [
      /* @__PURE__ */ i(
        "label",
        {
          className: Fe.perPageLabel,
          htmlFor: R,
          children: c
        }
      ),
      /* @__PURE__ */ i("div", { className: Fe.perPageSelect, children: /* @__PURE__ */ i(
        yo,
        {
          id: R,
          onChange: W,
          size: "sm",
          value: D,
          children: s.map((J) => /* @__PURE__ */ i(vo, { value: J.toString(), children: J }, J))
        }
      ) })
    ] }), me = () => {
      const J = a <= 0 ? 0 : g * D - D + 1, Ce = Math.min(a, g * D);
      return /* @__PURE__ */ L("div", { className: Fe.range, "aria-live": "polite", children: [
        /* @__PURE__ */ i("span", { className: Fe.rangeStart, children: J }),
        " -",
        " ",
        /* @__PURE__ */ i("span", { className: Fe.rangeEnd, children: Ce }),
        " ",
        /* @__PURE__ */ L("span", { className: Fe.rangeTotalLabel, children: [
          h,
          " ",
          /* @__PURE__ */ i("span", { className: Fe.rangeTotal, children: a }),
          " ",
          l
        ] })
      ] });
    }, ge = () => /* @__PURE__ */ L("div", { className: Fe.summary, children: [
      re(),
      me()
    ] }), De = S(Fe.pagination.base, P);
    return /* @__PURE__ */ L(
      "div",
      {
        className: De,
        id: F,
        role: "navigation",
        ref: G,
        "aria-label": m,
        children: [
          ge(),
          X()
        ]
      }
    );
  }
);
ac.displayName = "DDSPagination";
const oc = "Popover", lc = {
  srCloseLabel: "close popover"
}, ic = {
  sm: "sm",
  md: "md",
  lg: "lg"
}, Kt = {
  base: "dds__popover",
  size: {
    sm: "dds__popover--sm",
    md: "dds__popover--md",
    lg: "dds__popover--lg"
  },
  open: "dds__popover--open",
  content: "dds__popover__content",
  body: "dds__popover__body",
  header: "dds__popover__header",
  headline: "dds__popover__headline",
  animating: "dds__popover--animating",
  close: "dds__popover__close",
  pointer: "dds__popover__pointer"
}, bo = (e) => {
  const { children: t, className: n, headingLevel: r = "h6", ...s } = e, a = r, o = S(Kt.headline, n);
  return /* @__PURE__ */ i(a, { ...s, className: o, children: t });
};
bo.displayName = "DDSPopoverTitle";
const cc = he((e, t) => {
  const {
    children: n,
    className: r,
    closeOnScroll: s = !1,
    localization: a,
    placement: o = j.top,
    size: l = ic.sm,
    title: c,
    trigger: m,
    unmountOnClose: u = !0,
    ...d
  } = e, h = je(lc, a), [p, y] = U(!1), [_, v] = U(!1), [f, w] = U(!1), D = E(null), C = E(null), x = E(null), b = E(null), g = E(null), N = E(null), { id: $ } = rt(
    se(c) ? void 0 : c.id,
    void 0,
    Pe(oc)
  );
  _e(t, () => ({
    default: D.current
  }));
  const T = () => {
    _ || v(!0), y(!0), w(!0);
  }, I = ae(() => {
    y(!0), w(!1);
  }, []), k = () => {
    f ? I() : T();
  }, P = (q) => {
    var V;
    if (!q)
      return !0;
    const le = (V = D.current) == null ? void 0 : V.contains(q), ye = q === x.current, te = q === g.current;
    return !le && !ye && !te;
  }, K = (q) => {
    f && P(q.relatedTarget) && I();
  }, G = () => {
    !f && u && v(!1), y(!1);
  }, z = ae(
    (q) => {
      q.target !== C.current && s && f && I();
    },
    [I, s, f]
  ), F = ae(() => {
    f && I();
  }, [I, f]);
  Q(() => (window.addEventListener("scroll", z, !0), window.addEventListener("resize", F, !0), () => {
    window.removeEventListener("scroll", z, !0), window.removeEventListener("resize", F, !0);
  }), [z, F]), Q(() => {
    if (_ && f) {
      if (!x.current || !D.current || !b.current || !g.current)
        return;
      const { position: q, pointer: le } = Un({
        trigger: x.current,
        target: D.current,
        placement: o,
        placementFallback: La(o),
        flip: !0,
        adjustToEdge: !0,
        offsets: { x: 12, y: 12 },
        gutters: { x: 12, y: 12 },
        pointer: 12,
        pointerOffset: { x: 12, y: 12 }
      });
      D.current.style.transform = `translate(${q.left}px, ${q.top}px)`, b.current.style.left = `${le.left}px`, b.current.style.top = `${le.top}px`, N.current = jn(D.current), g.current.focus();
    }
    return () => {
      N.current && N.current.dispose();
    };
  }, [_, f, o]);
  const Y = Cn(m, {
    onClick: (q) => {
      k(), m.props.onClick && m.props.onClick(q);
    },
    ref: (q) => {
      if (!q)
        return;
      x.current = q.default ? q.default : q;
      const { ref: le } = m;
      typeof le == "function" ? le(q) : le && (le.current = q);
    }
  }), M = S(
    Kt.base,
    Kt.size[l],
    {
      [Kt.animating]: p,
      [Kt.open]: f
    },
    r
  ), ee = se(c) ? { children: c } : c, W = /* @__PURE__ */ L(
    "div",
    {
      ...d,
      "aria-labelledby": c ? $ : void 0,
      role: "dialog",
      className: M,
      ref: D,
      onBlur: K,
      onAnimationEnd: G,
      tabIndex: -1,
      children: [
        /* @__PURE__ */ i("div", { className: Kt.pointer, ref: b }),
        /* @__PURE__ */ L("div", { className: Kt.content, ref: C, children: [
          /* @__PURE__ */ L("div", { className: Kt.header, children: [
            c && /* @__PURE__ */ i(bo, { ...ee, id: $ }),
            /* @__PURE__ */ i(
              "button",
              {
                className: Kt.close,
                type: "button",
                "aria-label": h.srCloseLabel,
                onClick: I,
                ref: g,
                children: /* @__PURE__ */ i(
                  "svg",
                  {
                    className: xe.base,
                    viewBox: "0 0 32 32",
                    "aria-hidden": "true",
                    focusable: "false",
                    dangerouslySetInnerHTML: { __html: qn({ pathOnly: !0 }) }
                  }
                )
              }
            )
          ] }),
          /* @__PURE__ */ i("div", { className: Kt.body, children: n })
        ] })
      ]
    }
  );
  return /* @__PURE__ */ L(en, { children: [
    Y,
    _ ? In(W, document.body) : null
  ] });
});
cc.displayName = "DDSPopover";
const dc = {
  sm: "sm",
  md: "md",
  lg: "lg"
}, ra = {
  default: "default",
  inline: "inline"
}, aa = {
  default: "{progress}%",
  usingSteps: "{value} / {max-value}"
}, Ht = `${$e}progress-bar`, Jt = {
  base: Ht,
  dynamicTransition: "dds__dynamic-progress-bar",
  elements: {
    label: `${Ht}__label`,
    // Changed from value to amount, due to checkmarx
    // reporting problems with the keyword value
    amount: {
      container: `${Ht}__value`,
      displayed: `${Ht}__value__display`
    },
    indicator: `${Ht}__indicator`,
    helper: `${Ht}__helper-text`
  },
  indeterminate: `${Ht}--indeterminate`,
  placement: `${Ht}--start`,
  sizes: {
    lg: "",
    md: `${Ht}--md`,
    sm: `${Ht}--sm`
  }
}, Js = "ProgressBar", uc = {
  successMessage: "Completed",
  percentFormat: aa.default,
  stepsFormat: aa.usingSteps
}, mc = he(
  (e, t) => {
    const {
      className: n,
      helperText: r,
      indeterminate: s = !1,
      id: a,
      label: o,
      localization: l,
      maxValue: c = 100,
      placement: m = ra.default,
      size: u = dc.lg,
      steps: d = !1,
      value: h = 0,
      ...p
    } = e, y = E(null), _ = je(
      uc,
      l
    ), { id: v } = rt(a, void 0, Pe(Js)), { id: f } = rt(
      !se(r) && r.id ? r.id : void 0,
      void 0,
      `${Pe(Js)}-helper-text`
    ), { id: w } = rt(
      !se(o) && o.id ? o.id : void 0,
      void 0,
      `${Pe(Js)}-label`
    ), D = Math.max(0, Math.min(Math.floor(h * 100 / c), 100)), C = S(
      Jt.base,
      {
        [Jt.placement]: m === ra.inline,
        [Jt.indeterminate]: s,
        [Jt.sizes[u]]: u
      },
      n
    ), x = ae(() => d ? _.stepsFormat.replace("{value}", h.toString()).replace("{max-value}", c.toString()) : D === c ? _.successMessage : _.percentFormat.replace("{progress}", D.toString()).replace("{value}", h.toString()).replace("{max-value}", c.toString()), [_, c, h]), b = () => {
      if (!ke(o))
        return null;
      const T = se(o) ? { children: o } : o;
      return /* @__PURE__ */ i(
        "span",
        {
          className: Jt.elements.label,
          id: w,
          ...T
        }
      );
    }, g = () => s ? null : /* @__PURE__ */ i("span", { className: Jt.elements.amount.container, "aria-live": "polite", children: /* @__PURE__ */ i("span", { className: Jt.elements.amount.displayed, children: x() }) }), N = () => /* @__PURE__ */ i(
      "div",
      {
        "aria-valuemin": s ? void 0 : 0,
        "aria-valuemax": s ? void 0 : c,
        "aria-valuenow": s ? void 0 : h,
        "aria-labelledby": ke(o) ? w : void 0,
        "aria-describedby": ke(r) ? f : void 0,
        className: Jt.elements.indicator,
        id: v,
        role: "progressbar",
        style: s ? {} : { "--progress": `${D}%` }
      }
    ), $ = () => {
      if (!ke(r) || m === "inline")
        return null;
      const T = se(r) ? { children: r } : r;
      return /* @__PURE__ */ i(
        "span",
        {
          id: f,
          className: Jt.elements.helper,
          ...T
        }
      );
    };
    return _e(t, () => ({
      default: y.current
    })), /* @__PURE__ */ L(
      "div",
      {
        ...p,
        "aria-busy": s,
        "aria-live": s ? "polite" : void 0,
        className: C,
        ref: y,
        children: [
          b(),
          g(),
          N(),
          $()
        ]
      }
    );
  }
);
mc.displayName = "DDSProgressBar";
const _o = ct(null), pc = () => {
  const e = dt(_o);
  if (!e)
    throw new Error(
      "useProgressTrackerContext must be used within a DDSProgressTrackerContext.Provider"
    );
  return e;
}, fc = {
  inProgress: "in-progress",
  complete: "complete",
  active: "active",
  inactive: "inactive"
  // This is the default state
}, oa = {
  sm: "sm",
  lg: "lg"
}, la = {
  horizontal: "horizontal",
  vertical: "vertical"
}, hc = {
  base: "dds__progress-tracker",
  vertical: "dds__progress-tracker--vertical",
  small: "dds__progress-tracker--sm",
  item: {
    base: "dds__progress-tracker__item",
    inProgress: "dds__progress-tracker--in-progress",
    complete: "dds__progress-tracker--complete",
    active: "dds__progress-tracker--active",
    circle: "dds__progress-tracker__circle",
    icon: "dds__progress-tracker__icon",
    content: "dds__progress-tracker__content",
    stepName: "dds__progress-tracker__step-name"
  }
}, bc = {
  srCompleted: "Completed",
  srNotStarted: "Not started"
}, jt = {
  ...hc,
  srOnly: "dds__progress-tracker--sr-only"
}, _c = he(
  (e, t) => {
    const {
      children: n,
      className: r,
      localization: s,
      alignment: a = la.horizontal,
      size: o = oa.lg,
      ...l
    } = e, c = E(null);
    _e(t, () => ({
      default: c.current
    }));
    const m = je(bc, s), u = S(
      jt.base,
      { [jt.vertical]: a === la.vertical },
      { [jt.small]: o === oa.sm },
      r
    ), d = ve(
      () => ({
        localization: m
      }),
      [m]
    );
    return /* @__PURE__ */ i(_o.Provider, { value: d, children: /* @__PURE__ */ i("ol", { ...l, className: u, ref: c, children: n }) });
  }
);
_c.displayName = "DDSProgressTracker";
const gc = (e) => {
  const { children: t, className: n, status: r = fc.inactive, ...s } = e, { localization: a } = pc(), o = S(
    jt.item.base,
    { [`dds__progress-tracker--${r}`]: r },
    n
  );
  return /* @__PURE__ */ L(
    "li",
    {
      ...s,
      className: o,
      "aria-current": r === "in-progress",
      children: [
        r === "complete" && /* @__PURE__ */ i("span", { className: jt.srOnly, children: a.srCompleted }),
        r === "inactive" && /* @__PURE__ */ i("span", { className: jt.srOnly, children: a.srNotStarted }),
        /* @__PURE__ */ i("span", { className: jt.item.circle, children: /* @__PURE__ */ i("span", { className: jt.item.icon }) }),
        /* @__PURE__ */ i("div", { className: jt.item.content, children: t })
      ]
    }
  );
};
gc.displayName = "DDSProgressTrackerStep";
const vc = (e) => {
  const { children: t, className: n, ...r } = e, s = S(jt.item.stepName, n);
  return /* @__PURE__ */ i("div", { ...r, className: s, children: t });
};
vc.displayName = "DDSProgressTrackerStepName";
const yc = (e) => {
  const { children: t, ...n } = e;
  return /* @__PURE__ */ i("div", { ...n, children: t });
};
yc.displayName = "DDSProgressTrackerStepSummary";
const go = "RadioButton", zs = {
  sm: "sm",
  lg: "lg"
}, ia = {
  horizontal: "horizontal",
  vertical: "vertical"
}, qt = {
  base: "dds__radio-button",
  errorText: "dds__invalid-feedback",
  errorIcon: "dds__radio-button__error-text",
  group: "dds__radio-button-group",
  fieldset: {
    base: "dds__fieldset",
    alignment: {
      horizontal: "dds__fieldset--inline"
    },
    size: {
      lg: "",
      sm: "dds__fieldset--sm"
    }
  },
  input: "dds__radio-button__input",
  isInvalid: "dds__is--invalid",
  label: "dds__radio-button__label",
  size: {
    lg: "",
    sm: "dds__radio-button--sm"
  },
  visualIndicator: "dds__visual-indicator"
}, wc = he((e, t) => {
  const {
    className: n,
    inactive: r = !1,
    label: s,
    required: a = !1,
    size: o = zs.lg,
    ...l
  } = e, c = E(null), m = Pe(go), u = E(Me()).current, d = e.id || `${m}-${u}`, h = `${m}-wrapper-${u}`, p = `${m}-label-${u}`, y = (f) => {
    f.detail > 1 && f.preventDefault(), !se(s) && s.onMouseDown && s.onMouseDown(f);
  }, _ = se(s) ? { children: s } : s, v = S(
    qt.base,
    {
      [qt.size[o]]: o != zs.lg
    },
    n
  );
  return _e(t, () => ({
    default: c.current,
    radio: c.current
  })), /* @__PURE__ */ L("div", { id: h, className: v, children: [
    /* @__PURE__ */ i(
      "input",
      {
        ...l,
        "aria-disabled": r,
        "aria-labelledby": p,
        "aria-required": a,
        className: qt.input,
        disabled: r,
        id: d,
        ref: c,
        type: "radio"
      }
    ),
    /* @__PURE__ */ i(
      Tt,
      {
        ..._,
        id: p,
        className: qt.label,
        htmlFor: d,
        onMouseDown: y,
        children: /* @__PURE__ */ i("div", { children: _.children })
      }
    )
  ] });
});
wc.displayName = "DDSRadioButton";
const Wd = he((e, t) => {
  const {
    alignment: n = ia.vertical,
    children: r,
    className: s,
    errorMessage: a,
    id: o,
    inactive: l = !1,
    legend: c,
    size: m = zs.lg,
    visualIndicator: u,
    ...d
  } = e, h = E(null), p = Pe(go), y = E(Me()).current, _ = o || `${p}-fieldset-${y}`, v = `${p}-legend-${y}`, f = a ? `${p}-error-${y}` : void 0;
  _e(t, () => ({
    default: h.current
  }));
  const w = S(
    qt.fieldset.base,
    qt.group,
    {
      [qt.fieldset.alignment[n]]: n !== ia.vertical,
      [qt.fieldset.size[m]]: m !== zs.lg,
      [qt.isInvalid]: !!a,
      [qt.visualIndicator]: !!u
    },
    s
  );
  return /* @__PURE__ */ L(
    "fieldset",
    {
      ...d,
      "aria-describedby": f,
      "aria-invalid": !!a,
      className: w,
      disabled: l,
      id: _,
      role: "radiogroup",
      ref: h,
      children: [
        c && /* @__PURE__ */ i("legend", { id: v, children: c }),
        r,
        (() => {
          if (!a)
            return null;
          const C = se(a) ? { children: a } : a;
          return /* @__PURE__ */ i(Bt, { id: f, ...C });
        })()
      ]
    }
  );
}), $s = {
  srClearButtonText: "Clear search",
  srSearchButtonText: "Search",
  /** @deprecated no longer needed */
  srClearButtonHidden: "Clear button hidden",
  /** @deprecated no longer needed */
  srClearButtonAvailable: "Clear button available"
}, Cc = "Search", Ke = {
  base: "dds__search",
  sizes: {
    lg: "",
    sm: "dds__search--sm"
  },
  label: Ts.base,
  wrapper: "dds__search__wrapper",
  control: "dds__search__control",
  actionGroup: "dds__search__action-group",
  action: "dds__search__action",
  actions: {
    clear: "dds__search__action-clear",
    submit: "dds__search__action-submit",
    hide: "dds__search__action--hide"
  }
}, ca = {
  lg: "lg",
  sm: "sm"
}, Mr = (e = {}) => Ze({ ...e, path: '<path d="M22 8.46l-6 6-6-6-1.52 1.54 6 6-6 6 1.5 1.5 6-6 6 6 1.52-1.5-6-6 6-6zM16 0c-8.837 0-16 7.163-16 16s7.163 16 16 16c8.837 0 16-7.163 16-16v0c0-8.837-7.163-16-16-16v0zM16 29.86c-7.655 0-13.86-6.205-13.86-13.86s6.205-13.86 13.86-13.86c7.655 0 13.86 6.205 13.86 13.86v0c-0.011 7.65-6.21 13.849-13.859 13.86h-0.001z"></path>' }), Dc = (e = {}) => Ze({ ...e, path: '<path d="M32 30.52l-10.6-10.52c1.72-2.133 2.761-4.877 2.761-7.864 0-0.048-0-0.096-0.001-0.143l0 0.007c0-0 0-0.001 0-0.001 0-6.627-5.373-12-12-12-0.056 0-0.112 0-0.168 0.001l0.008-0c-6.642 0.067-12.001 5.467-12.001 12.119 0 0.063 0.001 0.127 0.001 0.19l-0-0.010c0 6.627 5.373 12 12 12v0c0.096 0.003 0.209 0.004 0.322 0.004 2.95 0 5.643-1.101 7.69-2.915l-0.012 0.011 10.6 10.6 1.48-1.48zM12 22.26c-5.523 0-10-4.477-10-10v0c0-0.006-0-0.013-0-0.021 0-5.547 4.463-10.052 9.994-10.119l0.006-0c5.523 0 10 4.477 10 10v0c-0.011 5.547-4.465 10.050-9.992 10.14l-0.008 0z"></path>' }), xc = he((e, t) => {
  const {
    className: n,
    defaultValue: r,
    id: s,
    inactive: a,
    label: o,
    localization: l,
    onSearchChange: c,
    onSearchButtonClick: m = () => null,
    onClearButtonClick: u = () => null,
    onKeyDown: d = () => null,
    size: h = ca.lg,
    value: p,
    ...y
  } = e;
  delete y.onChange;
  const _ = je($s, l), v = E(null), [f, w] = Nt(p, c, r, "", [
    "value",
    "onChange",
    "defaultValue"
  ]), D = Pe(Cc), C = E(Me()).current, x = s || `${D}-${C}`, b = !se(o) && o.id ? o.id : `${D}-label-${C}`, g = (R) => {
    switch (R.key) {
      case "Enter":
        R.preventDefault(), T();
        break;
      case "Escape":
        $(R);
        break;
    }
    d(R);
  }, N = (R) => {
    w(R.target.value);
  }, $ = (R) => {
    u(R), w("");
  }, T = () => {
    m(f);
  }, I = () => {
    const R = S(xe.base), B = S(
      Ke.action,
      Ke.actions.submit
    );
    return /* @__PURE__ */ i(
      gt,
      {
        "aria-label": _.srSearchButtonText,
        className: B,
        iconOnly: !0,
        inactive: a,
        kind: Ps.tertiary,
        onClick: T,
        size: Ms.mini,
        type: "button",
        children: /* @__PURE__ */ i(
          "svg",
          {
            className: R,
            viewBox: "0 0 32 32",
            "aria-hidden": "true",
            focusable: "false",
            dangerouslySetInnerHTML: { __html: Dc({ pathOnly: !0 }) }
          }
        )
      }
    );
  }, k = () => {
    const R = S(xe.base), B = S(
      Ke.action,
      Ke.actions.clear,
      { [Ke.actions.hide]: f === "" }
    );
    return /* @__PURE__ */ i(
      gt,
      {
        "aria-label": _.srClearButtonText,
        className: B,
        iconOnly: !0,
        inactive: a,
        kind: Ps.tertiary,
        onClick: $,
        size: Ms.mini,
        type: "button",
        children: /* @__PURE__ */ i(
          "svg",
          {
            className: R,
            viewBox: "0 0 32 32",
            "aria-hidden": "true",
            focusable: "false",
            dangerouslySetInnerHTML: { __html: Mr({ pathOnly: !0 }) }
          }
        )
      }
    );
  }, P = () => {
    if (!ke(o))
      return null;
    const R = se(o) ? { children: o } : o;
    return /* @__PURE__ */ i(Tt, { ...R, id: b, htmlFor: x });
  };
  _e(t, () => ({
    default: v.current
  }));
  const K = S(Ke.base, {
    [Ke.sizes.sm]: h === ca.sm
  }), G = S(Ke.wrapper), z = S(Ke.control, n), F = S(Ke.actionGroup);
  return /* @__PURE__ */ L("div", { className: K, id: s, role: "search", children: [
    P(),
    /* @__PURE__ */ L("div", { className: G, children: [
      /* @__PURE__ */ i(
        "input",
        {
          ...y,
          "aria-labelledby": ke(o) ? b : void 0,
          className: z,
          disabled: a,
          id: x,
          onChange: N,
          onKeyDown: g,
          ref: v,
          value: f
        }
      ),
      /* @__PURE__ */ L("div", { className: F, children: [
        k(),
        I()
      ] })
    ] })
  ] });
});
xc.displayName = "DDSearch";
const vo = (e) => {
  const { label: t, value: n, children: r, inactive: s = !1, ...a } = e;
  return /* @__PURE__ */ i("option", { ...a, value: n, disabled: s, children: t ?? r });
}, da = {
  sm: "sm",
  lg: "lg"
}, Sc = "Select", Qt = {
  basic: "dds__select",
  placeholder: "dds__select--placeholder",
  wrapper: "dds__select__wrapper",
  field: "dds__select__field",
  optionPlaceholder: "dds__select__option--placeholder",
  helperText: "dds__select__helper",
  chevronIcon: "dds__select__chevron",
  feedbackIcon: "dds__select__feedback__icon",
  errorText: "dds__invalid-feedback",
  isInvalid: "dds__is--invalid",
  sizes: {
    sm: "dds__select--sm",
    lg: ""
    // Default size does not implement class
  }
}, yo = he((e, t) => {
  const {
    children: n,
    className: r,
    defaultValue: s,
    errorMessage: a,
    helperText: o,
    id: l,
    inactive: c,
    label: m,
    onChange: u,
    placeholder: d,
    required: h = !1,
    size: p = da.lg,
    value: y,
    ..._
  } = e, v = E(Me()).current, f = E(null), w = typeof y < "u", D = typeof s < "u", [C, x] = U(
    w && y !== "" ? !1 : !(D && s !== "")
  ), b = Pe(Sc), g = l || `${b}-${v}`, N = `${b}-error-${v}`, $ = `${b}-helper-${v}`, T = `${b}-label-${v}`, I = S(Qt.basic, {
    [`${Qt.basic}--${p}`]: p !== da.lg,
    [Qt.isInvalid]: a
  }), k = S(Qt.wrapper), P = S(
    Qt.field,
    { [Qt.placeholder]: C },
    r
  );
  _e(t, () => ({
    default: f.current,
    select: f.current
  }));
  const K = (M) => {
    x(M.target.value === ""), u && u(M);
  }, G = () => {
    if (!a)
      return null;
    const M = se(a) ? { children: a } : a;
    return /* @__PURE__ */ i(Bt, { id: N, ...M });
  }, z = () => {
    if (!o || a)
      return null;
    const M = se(o) ? { children: o } : o;
    return /* @__PURE__ */ i(hn, { id: $, ...M });
  }, F = () => {
    if (!a)
      return null;
    const M = S(Qt.feedbackIcon);
    return /* @__PURE__ */ i(
      "svg",
      {
        className: M,
        viewBox: "0 0 32 32",
        "aria-hidden": "true",
        focusable: "false",
        dangerouslySetInnerHTML: { __html: fn({ pathOnly: !0 }) }
      }
    );
  }, R = () => {
    if (!m)
      return null;
    const M = se(m) ? { children: m } : m;
    return /* @__PURE__ */ i(Tt, { id: T, htmlFor: g, ...M });
  }, B = () => {
    const M = S(Qt.chevronIcon);
    return /* @__PURE__ */ i(
      "svg",
      {
        className: M,
        viewBox: "0 0 32 32",
        "aria-hidden": "true",
        focusable: "false",
        dangerouslySetInnerHTML: { __html: kn({ pathOnly: !0 }) }
      }
    );
  }, Y = () => {
    if (!d && d !== "")
      return null;
    const M = S(Qt.optionPlaceholder);
    return /* @__PURE__ */ i(vo, { value: "", className: M, children: d });
  };
  return /* @__PURE__ */ L("div", { className: I, children: [
    R(),
    /* @__PURE__ */ L("div", { className: k, children: [
      /* @__PURE__ */ L(
        "select",
        {
          ..._,
          "aria-describedby": $ || N,
          "aria-labelledby": T,
          "aria-invalid": !!a,
          "aria-required": h,
          className: P,
          defaultValue: s,
          disabled: c,
          id: g,
          ref: f,
          required: h,
          value: y,
          onChange: K,
          children: [
            Y(),
            n
          ]
        }
      ),
      B(),
      F(),
      z(),
      G()
    ] })
  ] });
});
yo.displayName = "DDSSelect";
const Ud = (e) => {
  const { children: t, inactive: n = !1, ...r } = e;
  return /* @__PURE__ */ i("optgroup", { ...r, disabled: n, children: t });
}, wo = ct(void 0), Co = () => {
  const e = dt(wo);
  if (e === void 0)
    throw new Error("useSideNavContext must be used within a SideNavContext.Provider");
  return e;
}, Ic = {
  base: "dds__side-nav",
  menu: "dds__side-nav__menu",
  toggle: "dds__side-nav__toggle",
  wrapper: "dds__side-nav__wrapper",
  fixed: "dds__side-nav__wrapper--fixed",
  toggleButton: "dds__side-nav__toggle > button",
  icon: "dds__side-nav__icon"
}, kc = {
  srExpandLabel: "Expand navigation",
  srCollapseLabel: "Collapse navigation",
  /**
   * @deprecated - this aria-live text should be removed.
   * https://confluence.dell.com/display/DDSYS/DDS+Engineering%3A+Components+%3E+Requirements+%3E+DRAFT%3A+Side+navigation
   */
  srToggleExpanded: "Navigation expanded",
  /**
   * @deprecated - this aria-live text should be removed.
   * https://confluence.dell.com/display/DDSYS/DDS+Engineering%3A+Components+%3E+Requirements+%3E+DRAFT%3A+Side+navigation
   */
  srToggleCollapsed: "Navigation collapsed",
  /**
   * @deprecated - this label is not necessary if you're already using it with a <nav>
   */
  srNavLabel: "Side Navigation"
}, un = {
  ...Ic,
  srOnly: "dds__side-nav--sr-only"
}, Nc = he((e, t) => {
  const {
    children: n,
    defaultExpanded: r,
    defaultExpandedGroups: s,
    defaultSelectedItem: a,
    expanded: o,
    fixed: l = !1,
    localization: c,
    onExpandedChange: m,
    onSelectedItemChange: u,
    selectedItem: d,
    ...h
  } = e, p = je(kc, c), y = (window == null ? void 0 : window.innerWidth) > 1023, [_, v] = Nt(
    o,
    m,
    r,
    y,
    ["expanded", "onExpandedChange", "defaultExpanded"]
  ), f = l || _, [w, D] = Nt(
    d,
    u,
    a,
    null,
    ["selectedItem", "onSelectedItemChange", "defaultSelectedItem"]
  ), [C, x] = U(null), b = E(null);
  Q(() => {
    (A.undefined(w) || A.null(w)) && x(null);
  }, [w, x]), _e(
    t,
    () => ({
      default: b.current,
      expanded: _,
      selectedItem: w
    }),
    [_, w]
  );
  const g = ae(() => {
    l || v(!_);
  }, [_, l, v]), N = ve(
    () => ({
      defaultExpandedGroups: s,
      expanded: f,
      onExpandedChange: g,
      onSelectedItemChange: D,
      selectedItem: w,
      selectedItemRef: C,
      setSelectedItemRef: x
    }),
    [
      s,
      f,
      g,
      D,
      w,
      C
    ]
  ), $ = S({
    [un.wrapper]: !0,
    [un.fixed]: l
  }), T = () => /* @__PURE__ */ i("div", { className: un.toggle, children: /* @__PURE__ */ i(
    "button",
    {
      type: "button",
      "aria-label": f ? p.srCollapseLabel : p.srExpandLabel,
      "aria-expanded": f ? "true" : "false",
      onClick: g,
      dangerouslySetInnerHTML: {
        __html: f ? bs() : $r()
      }
    }
  ) });
  return /* @__PURE__ */ i(wo.Provider, { value: N, children: /* @__PURE__ */ L("nav", { ...h, "data-expanded": f, className: $, ref: b, children: [
    /* @__PURE__ */ i("section", { className: un.base, children: /* @__PURE__ */ i("ul", { className: un.menu, role: "menu", children: n }) }),
    T()
  ] }) });
});
Nc.displayName = "DDSSideNav";
const Qs = {
  base: "dds__side-nav__group",
  selected: "dds__side-nav__group--selected",
  collapse: "dds__collapse",
  chevron: "dds__side-nav__group__chevron"
}, Tc = he(
  (e, t) => {
    const { id: n, label: r, icon: s, children: a, ...o } = e, l = E(null), c = E(null), m = E(n || Me().toString()).current, {
      selectedItemRef: u,
      expanded: d,
      onExpandedChange: h,
      defaultExpandedGroups: p
    } = Co(), _ = p !== void 0 || !d ? A.array(p) ? p.includes(m) : p === m : !1, [v, f] = U(_), w = () => {
      d ? f(!v) : (h(!0), v || f(!0));
    };
    _e(t, () => ({
      default: c.current
    }));
    const D = d ? v : !1, C = () => {
      var b;
      return (b = l.current) == null ? void 0 : b.contains(u);
    }, x = S({
      [Qs.base]: !0,
      [Qs.selected]: C()
    });
    return /* @__PURE__ */ L("li", { className: x, ref: l, role: "none", children: [
      /* @__PURE__ */ L(
        "button",
        {
          ...o,
          ref: c,
          type: "button",
          onClick: w,
          "aria-expanded": D,
          role: "menuitem",
          children: [
            Yt({ icon: s, className: un.icon }),
            /* @__PURE__ */ i("span", { children: r }),
            /* @__PURE__ */ i(
              "svg",
              {
                className: Qs.chevron,
                viewBox: "0 0 32 32",
                "aria-hidden": "true",
                focusable: "false",
                dangerouslySetInnerHTML: { __html: kn({ pathOnly: !0 }) }
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ i("ul", { className: un.menu, children: a })
    ] });
  }
);
Tc.displayName = "DDSSideNavGroup";
const ua = {
  base: "dds__side-nav__item",
  selected: "dds__side-nav__item--selected"
}, $c = he(
  (e, t) => {
    const { id: n, icon: r, children: s, onClick: a, ...o } = e, l = E(null), c = E(null), m = E(n || Me().toString()).current, {
      selectedItem: u,
      setSelectedItemRef: d,
      expanded: h,
      onExpandedChange: p,
      onSelectedItemChange: y
    } = Co(), _ = (w) => {
      y(m), h || p(!0), a && a(w);
    };
    Q(() => {
      u === m && d(l.current);
    }, [u, d]), _e(t, () => ({
      default: c.current
    }));
    const v = ae(
      () => u === m,
      [u, m]
    ), f = S({
      [ua.base]: !0,
      [ua.selected]: v()
    });
    return Q(() => {
      v() && d(l.current);
    }, [v, d]), /* @__PURE__ */ i("li", { ref: l, className: f, role: "none", children: /* @__PURE__ */ L("a", { ...o, ref: c, onClick: _, role: "menuitem", children: [
      Yt({ icon: r, className: un.icon }),
      /* @__PURE__ */ i("span", { children: s })
    ] }) });
  }
);
$c.displayName = "DDSSideNavItem";
const Pc = "Switch", ma = {
  sm: "sm",
  lg: "lg"
}, pa = {
  start: "start",
  spaceBetween: "space-between"
}, Mc = {
  base: "dds__switch",
  sizes: {
    lg: "",
    sm: "dds__switch--sm"
  },
  alignHorizontalStartBase: "dds__switch--horizontal-start",
  label: "dds__switch__label",
  area: "dds__switch__area",
  track: "dds__switch__track",
  handle: "dds__switch__handle",
  controlLabel: "dds__switch__control-label",
  controlLabelOn: "dds__switch__control-label__on",
  controlLabelOff: "dds__switch__control-label__off"
}, _t = {
  ...Mc,
  inactive: "dds__switch--inactive",
  input: "dds__switch__input",
  labelSpan: "dds__switch__label-span",
  noLabel: "dds__switch--no-label"
}, Lc = {
  controlLabelOn: "On",
  controlLabelOff: "Off"
}, Ec = he((e, t) => {
  const {
    className: n,
    displayControlValues: r = !0,
    horizontalAlignment: s = pa.spaceBetween,
    id: a,
    inactive: o,
    label: l,
    localization: c = Lc,
    onChange: m,
    size: u = ma.lg,
    ...d
  } = e, h = E(null), p = Pe(Pc), y = E(Me()).current, _ = a || `${p}-${y}`;
  _e(t, () => ({
    default: h.current,
    switch: h.current
  }));
  const v = () => l ? /* @__PURE__ */ i("span", { className: _t.labelSpan, children: l }) : null, f = () => r ? /* @__PURE__ */ L("span", { className: _t.controlLabel, children: [
    /* @__PURE__ */ i("span", { className: _t.controlLabelOn, children: c.controlLabelOn }),
    /* @__PURE__ */ i("span", { className: _t.controlLabelOff, children: c.controlLabelOff })
  ] }) : null, w = (C) => {
    C.key === "Enter" && h.current.click();
  }, D = S(
    _t.base,
    {
      [_t.alignHorizontalStartBase]: s === pa.start,
      [_t.inactive]: o,
      [_t.noLabel]: !l,
      [_t.sizes.sm]: u === ma.sm
    },
    n
  );
  return /* @__PURE__ */ i("div", { className: D, children: /* @__PURE__ */ L(Tt, { className: _t.label, htmlFor: _, children: [
    /* @__PURE__ */ i(
      "input",
      {
        ...d,
        "aria-disabled": o,
        className: _t.input,
        disabled: o,
        id: _,
        onChange: m,
        onKeyDown: w,
        ref: h,
        type: "checkbox",
        role: "switch"
      }
    ),
    v(),
    /* @__PURE__ */ L("div", { className: _t.area, "aria-hidden": "true", children: [
      /* @__PURE__ */ i("span", { className: _t.track, children: /* @__PURE__ */ i("span", { className: _t.handle }) }),
      f()
    ] })
  ] }) });
});
Ec.displayName = "DDSSwitch";
const Do = ct(
  null
), Hs = () => {
  const e = dt(Do);
  if (!e)
    throw new Error(
      "useTableColumnsWidthContext must be used within a DDSTableColumnsWidthContext.Provider"
    );
  return e;
}, xo = ct(null), tn = () => {
  const e = dt(xo);
  if (!e)
    throw new Error(
      "useTableFocusManagementContext must be used within a DDSTableFocusManagementContext.Provider"
    );
  return e;
}, So = ct(null), nn = () => {
  const e = dt(So);
  if (!e)
    throw new Error("useTablePinContext must be used within a DDSTablePinContext.Provider");
  return e;
}, bn = (e) => {
  const { columnIndex: t } = e;
  return {
    getCellPinStyles: (s, a) => {
      const o = {};
      return s.start !== void 0 && t <= s.start && (o.left = a[t]), s.end !== void 0 && t >= s.end && (o.right = a[t]), o;
    },
    getCellWidthStyles: (s, a, o) => {
      const { fit: l, maxWidth: c, minWidth: m, width: u } = s, d = {};
      return u !== void 0 ? (d.minWidth = `${u}px`, d.maxWidth = `${u}px`, d.width = `${u}px`) : o && l ? (d.flex = "0 0 auto", d.width = "unset", d.minWidth = m ? `${m}px` : "unset", c && (d.maxWidth = `${c}px`)) : t in a ? (d.flex = "0 0 auto", d.width = `${a[t]}px`, d.minWidth = m ? `${m}px` : "unset", c && (d.maxWidth = `${c}px`)) : (m && (d.minWidth = `${m}px`), c && (d.maxWidth = `${c}px`)), d;
    }
  };
}, Lr = `${$e}td`, ln = `${Lr}--expandable`, Fc = `${Lr}--selectable`, kt = {
  base: Lr,
  expandableCell: `${ln}`,
  expandableButton: {
    base: `${ln}__button`,
    screenReader: `${ln}__button__sr`,
    label: `${ln}__button__label`,
    opened: `${ln}__button--opened`,
    icon: `${ln}__button__icon`
  },
  expandable: {
    content: `${ln}-content`,
    empty: `${ln}--empty`
  },
  selectableCell: Fc,
  states: {
    focus: `${$e}td--focus`
  },
  align: {
    end: `${$e}td--align-end`
  }
}, fa = {
  grid: "grid",
  horizontal: "horizontal",
  "horizontal-alternating": "horizontal-alternating",
  "grid-alternating": "grid-alternating",
  freeform: "freeform",
  "freeform-alternating": "freeform-alternating"
}, ha = {
  default: "default",
  comfy: "comfy",
  compact: "compact"
}, br = {
  start: "start",
  end: "end"
}, Qe = {
  ariaLoading: "Loading table data",
  ariaRows: "rows available",
  changeSort: "Change Sort",
  collapseRow: "Collapse the row",
  columnFilterAriaLabel: "Filter {column} entries",
  columnFilterClearAriaLabel: "Clear {column} filter",
  columnFilterClearButtonAvailable: "Clear button available",
  columnFilterClearButtonHidden: "Clear button hidden",
  expandRow: "Expand the row",
  searchPlaceholder: "Table search",
  pinColumn: "Pin column",
  unpinColumn: "Unpin column",
  selectAllLabel: "Select all rows",
  selectedRowsTagLabel: {
    zero: void 0,
    one: "{count} row selected",
    two: void 0,
    few: void 0,
    many: void 0,
    other: "{count} rows selected"
  },
  selectedRowsTagDismissAriaLabel: "Clear selection",
  selectableCheckboxLabelSelect: "Select row {rowIndex}",
  bulkActionsMoreMenuLabel: "More",
  srLoadingLabel: "Loading",
  /** @deprecated now use just selectAllLabel instead */
  deselectAllLabel: "Deselect all rows",
  /** @deprecated now use just selectableCheckboxLabelSelect instead */
  selectableCheckboxLabelDeselect: "Deselect row {rowIndex}"
}, ba = {
  title: "No data available",
  description: "Content not found",
  render: void 0
}, er = {
  unsorted: "Unsorted",
  ascending: "Ascending",
  descending: "Descending"
}, it = {
  base: `${$e}table`,
  pin: {
    base: `${$e}table__col--pinned`,
    direction: {
      start: {
        anchor: `${$e}table__col--pinned-start-anchor`,
        pinned: `${$e}table__col--pinned-start`
      },
      end: {
        anchor: `${$e}table__col--pinned-end-anchor`,
        pinned: `${$e}table__col--pinned-end`
      }
    }
  },
  cell: `${$e}table__cell`,
  tableDynamicCol: `${$e}dynamic-col`,
  kind: {
    grid: "",
    horizontal: `${$e}table--horizontal`,
    "horizontal-alternating": `${$e}table--horizontal-alternating`,
    "grid-alternating": `${$e}table--grid-alternating`,
    freeform: `${$e}table--freeform`,
    "freeform-alternating": `${$e}table--freeform-alternating`
  },
  density: {
    compact: `${$e}table--compact`,
    comfy: `${$e}table--comfy`
  },
  stickyHeader: `${$e}table--sticky-header`
}, Io = (e) => {
  const { cell: t, column: n, columnIndex: r, row: s, rowIndex: a } = e, { className: o, value: l, ...c } = t, { render: m } = n, u = { cell: t, row: s }, { fitColumnsState: d, shouldUpdateFit: h } = Hs(), {
    isColumnPinnedAnchor: p,
    isColumnPinnedEnd: y,
    isColumnPinnedStart: _,
    pinnable: v,
    pinState: f,
    pinStatePosition: w
  } = nn(), { getCellWidthStyles: D, getCellPinStyles: C } = bn({
    columnIndex: r
  }), {
    bodyRowIndexBuffer: x,
    columnIndexBuffer: b,
    focusedCell: g,
    handleClick: N,
    handleKeyDown: $,
    role: T,
    subscribe: I
  } = tn(), k = a + x, P = r + b, K = `${k}-${P}`, G = () => {
    N(K);
  }, z = (Y) => {
    $({
      e: Y,
      keyboardFocusId: K,
      rowIndex: k,
      columnIndex: P
    });
  }, F = (Y) => {
    I({ id: K, node: Y });
  }, R = T !== "grid" ? void 0 : g === K ? 0 : -1, B = S(
    kt.base,
    {
      [it.pin.base]: v && (_(r) || y(r)),
      [it.pin.direction.start.pinned]: v && p(r) && _(r),
      [it.pin.direction.end.pinned]: v && p(r) && y(r)
    },
    o
  );
  return /* @__PURE__ */ i(
    "div",
    {
      ...c,
      className: B,
      "data-col": r,
      onClick: T === "grid" ? G : void 0,
      onKeyDown: z,
      ref: F,
      role: T === "grid" ? "gridcell" : "cell",
      tabIndex: R,
      style: {
        ...D(n, d, h),
        ...C(f, w)
      },
      children: /* @__PURE__ */ i("span", { className: it.cell, children: m ? m(u) : l })
    }
  );
};
Io.displayName = "DDSTableBodyCell";
const ko = (e) => {
  const {
    columnIndex: t,
    expandableContent: n,
    expanded: r,
    localization: s,
    rowIndex: a,
    toggleExpanded: o,
    ...l
  } = e, { bodyRowIndexBuffer: c, focusedCell: m, handleClick: u, handleKeyDown: d, role: h, subscribe: p } = tn(), { isColumnPinnedStart: y, pinnable: _, pinState: v, pinStatePosition: f } = nn(), { getCellPinStyles: w } = bn({
    columnIndex: t
  }), D = a + c, C = 0, x = `${D}-${C}`, b = () => {
    u(x);
  }, g = (P) => {
    if (h === "grid") {
      switch (P.key) {
        case "Enter":
        case " ":
          o();
          break;
      }
      d({
        e: P,
        keyboardFocusId: x,
        rowIndex: D,
        columnIndex: C
      });
    }
  }, N = (P) => {
    p({ id: x, node: P });
  }, $ = h !== "grid" ? void 0 : m === x ? 0 : -1, T = S(kt.base, kt.expandableCell, {
    [it.pin.base]: _ && y(t)
  }), I = S(xe.base, kt.expandableButton.icon), k = S(kt.expandableButton.base, {
    [kt.expandableButton.opened]: r
  });
  return /* @__PURE__ */ i(
    "div",
    {
      ...l,
      "aria-expanded": h !== "grid" || !n ? void 0 : r,
      "aria-label": h !== "grid" || !n ? void 0 : r ? s == null ? void 0 : s.srCollapseRow : s == null ? void 0 : s.srExpandRow,
      className: T,
      onClick: h === "grid" ? b : void 0,
      onKeyDown: g,
      ref: N,
      role: h === "grid" ? "gridcell" : "cell",
      tabIndex: $,
      style: w(v, f),
      children: n && /* @__PURE__ */ i(
        "button",
        {
          type: "button",
          "aria-expanded": r,
          "aria-label": r ? s == null ? void 0 : s.srCollapseRow : s == null ? void 0 : s.srExpandRow,
          className: k,
          tabIndex: h === "grid" ? -1 : void 0,
          onClick: o,
          children: /* @__PURE__ */ i(
            "svg",
            {
              viewBox: "0 0 32 32",
              "aria-hidden": "true",
              focusable: "false",
              className: I,
              dangerouslySetInnerHTML: { __html: kn({ pathOnly: !0 }) }
            }
          )
        }
      )
    }
  );
};
ko.displayName = "DDSTableBodyExpandableCell";
const ks = `${$e}tr`, us = {
  base: `${ks}`,
  expandable: {
    base: `${ks}__expandable`,
    expanded: `${ks}--expanded`
  },
  selected: `${ks}--selected`
}, No = (e) => {
  const { children: t, rowIndex: n, ...r } = e, { bodyRowIndexBuffer: s, focusedCell: a, handleClick: o, handleKeyDown: l, role: c, subscribe: m } = tn(), u = n + s, d = `${u}-0-expandable-row`, h = () => {
    o(d);
  }, p = (D) => {
    l({ e: D, keyboardFocusId: d, rowIndex: u, columnIndex: 0 });
  }, y = (D) => {
    m({ id: d, node: D });
  }, _ = c !== "grid" ? void 0 : a === d ? 0 : -1, v = S(kt.base, kt.expandableCell), f = S(kt.base, kt.expandable.content), w = S(
    us.base,
    us.expandable.base,
    us.expandable.expanded
  );
  return /* @__PURE__ */ L(
    "div",
    {
      ...r,
      "data-row": n,
      className: w,
      onClick: c === "grid" ? h : void 0,
      onKeyDown: p,
      ref: y,
      role: "row",
      tabIndex: _,
      children: [
        /* @__PURE__ */ i("div", { className: v }),
        /* @__PURE__ */ i("div", { className: f, children: t })
      ]
    }
  );
};
No.displayName = "DDSTableBodyExpandedRow";
const To = ct(null), Yn = () => {
  const e = dt(To);
  if (!e)
    throw new Error(
      "useTableSelectableRowsContext must be used within a DDSTableSelectableRowsContext.Provider"
    );
  return e;
}, $o = (e) => {
  const { columnIndex: t, localization: n, rowId: r, rowIndex: s, selectable: a = !0, ...o } = e, {
    bodyRowIndexBuffer: l,
    columnIndexBuffer: c,
    focusedCell: m,
    handleClick: u,
    handleKeyDown: d,
    role: h,
    subscribe: p
  } = tn(), { selectedRows: y, handleOnSelectedRowsChange: _ } = Yn(), { isColumnPinnedStart: v, pinnable: f, pinState: w, pinStatePosition: D } = nn(), { getCellPinStyles: C } = bn({
    columnIndex: t
  }), x = s + l, b = c - 1, g = `${x}-${b}`, N = () => {
    u(g);
  }, $ = (z) => {
    if (h === "grid") {
      switch (z.key) {
        case "Enter":
        case " ":
          r && _(r, K);
          break;
      }
      d({
        e: z,
        keyboardFocusId: g,
        rowIndex: x,
        columnIndex: b
      });
    }
  }, T = (z) => {
    p({ id: g, node: z });
  }, I = () => {
    r && _(r, K);
  }, k = h !== "grid" ? void 0 : m === g ? 0 : -1, P = S(kt.base, kt.selectableCell, {
    [it.pin.base]: f && v(t)
  }), K = !!(r && y.includes(r)), G = n == null ? void 0 : n.srSelectableCheckboxSelectLabel.replace(
    "{rowIndex}",
    `${s + 1}`
  );
  return /* @__PURE__ */ i(
    "div",
    {
      ...o,
      className: P,
      onClick: h === "grid" ? N : void 0,
      onKeyDown: $,
      ref: T,
      role: h === "grid" ? "gridcell" : "cell",
      tabIndex: k,
      "aria-label": h === "grid" ? G : void 0,
      style: C(w, D),
      children: /* @__PURE__ */ i(
        xr,
        {
          size: "sm",
          checked: K,
          onChange: I,
          inactive: !r || a === !1,
          tabIndex: h === "grid" ? -1 : 0,
          "aria-label": G
        }
      )
    }
  );
};
$o.displayName = "DDSTableBodySelectableCell";
const Po = (e) => {
  const { columns: t, componentKey: n, index: r, row: s, expandableRows: a, localization: o } = e, { className: l, id: c, columns: m, selectable: u = !0, ...d } = s, { expandableContent: h } = s, [p, y] = U(!1);
  delete d.expandableContent;
  const _ = () => {
    y(!p);
  }, { selectableRows: v, selectedRows: f } = Yn();
  Q(() => {
    y(!1);
  }, [s]);
  const w = S(us.base, l, {
    [us.selected]: c && f.includes(c)
  });
  return /* @__PURE__ */ L(en, { children: [
    /* @__PURE__ */ L("div", { ...d, className: w, "data-row": r, id: c, role: "row", children: [
      a && /* @__PURE__ */ i(
        ko,
        {
          columnIndex: -2,
          localization: o,
          expanded: p,
          toggleExpanded: _,
          expandableContent: !!h,
          rowIndex: r
        }
      ),
      v && /* @__PURE__ */ i(
        $o,
        {
          columnIndex: -1,
          localization: o,
          rowId: c,
          rowIndex: r,
          selectable: u
        }
      ),
      t.map((D, C) => {
        const x = `body-cell-${r}-${C}-${n}`;
        return /* @__PURE__ */ i(
          Io,
          {
            cell: m[C],
            column: D,
            columnIndex: C,
            row: s,
            rowIndex: r
          },
          x
        );
      })
    ] }),
    h && p && /* @__PURE__ */ i(No, { rowIndex: r, children: h(s) })
  ] });
};
Po.displayName = "DDSTableBodyRow";
const Rc = {
  base: `${$e}tbody`
}, Mo = (e) => {
  const { columns: t, componentKey: n, data: r, expandableRows: s, localization: a, ...o } = e;
  return /* @__PURE__ */ i("div", { ...o, className: Rc.base, role: "rowgroup", children: r && r.map((l, c) => {
    const m = `body-row-${c}-${n}`;
    return /* @__PURE__ */ i(
      Po,
      {
        localization: a,
        columns: t,
        componentKey: n,
        expandableRows: s,
        index: c,
        row: l
      },
      m
    );
  }) });
};
Mo.displayName = "DDSTableBody";
const Lo = ct(null), Er = () => {
  const e = dt(Lo);
  if (!e)
    throw new Error(
      "useTableDataSourceContext must be used within a DDSTableDataSourceContext.Provider"
    );
  return e;
}, Vt = `${$e}th`, tr = `${Vt}__button`, nr = `${Vt}__column-filter`, zc = {
  base: Vt,
  align: {
    end: `${Vt}--align-end`
  },
  states: {
    focus: `${$e}th--focus`
  },
  withAction: `${Vt}--action`,
  buttonScreenReader: `${$e}th__button-sr`,
  pinIcon: `${Vt}__pin-icon`,
  sortIcon: `${Vt}__sort-icon`,
  actionButton: {
    rest: tr,
    label: `${tr}-label`,
    icon: `${tr}-icon`
  },
  expandableCell: `${Vt}--expandable`,
  selectableCell: `${Vt}--selectable`,
  columnFilter: {
    rest: nr,
    control: `${nr}__control`,
    icon: `${nr}__icon`,
    modifier: `${Vt}--column-filter`
  }
}, Ye = zc, _r = 750, Eo = (e = {}) => Ze({ ...e, path: '<path d="M30.2 2.54h-28.4v3.46l10.9 13.58v9.88l6.54-2.76v-7.12l10.96-13.58v-3.46zM28 5.3l-10.9 13.52v6.46l-2.26 0.96v-7.42l-0.48-0.58-10.36-12.92v-0.64h24v0.62z"></path>' }), Fo = (e) => {
  const { column: t, columnIndex: n, localization: r } = e, { filter: s = !0, id: a, value: o } = t, { columnFilterAriaLabel: l, columnFilterClearAriaLabel: c } = r, { fitColumnsState: m, shouldUpdateFit: u } = Hs(), {
    isColumnPinnedAnchor: d,
    isColumnPinnedEnd: h,
    isColumnPinnedStart: p,
    pinnable: y,
    pinState: _,
    pinStatePosition: v
  } = nn(), { getCellWidthStyles: f, getCellPinStyles: w } = bn({
    columnIndex: n
  }), { columnFilter: D, setColumnFilter: C } = Er(), [x, b] = U("");
  Q(() => {
    const be = D.get(a);
    be !== x && b(be || "");
  }, [D]);
  const g = E(null), N = E(null), $ = E(), T = S(
    Ye.base,
    {
      [it.pin.base]: y && (p(n) || h(n)),
      [it.pin.direction.start.pinned]: y && d(n) && p(n),
      [it.pin.direction.end.pinned]: y && d(n) && h(n)
    },
    Ye.columnFilter.modifier
  ), I = S(
    Ke.base,
    Ke.sizes.sm,
    Ye.columnFilter.rest
  ), k = S(
    xe.base,
    Ye.columnFilter.icon
  ), P = S(
    Ke.control,
    Ye.columnFilter.control
  ), K = S(
    Xe.base,
    Xe.kinds.tertiary,
    Xe.sizes.mini,
    Xe.withIcon.only,
    Ke.action,
    Ke.actions.clear,
    {
      [Ke.actions.hide]: x === ""
    }
  ), G = (be) => {
    clearTimeout($.current), b(be.target.value), $.current = setTimeout(() => {
      C(a, be.target.value);
    }, _r);
  }, z = () => {
    clearTimeout($.current), b(""), C(a, "");
  }, F = ae(() => l.replace("{column}", `${o}`), [o, l]), R = ae(() => c.replace("{column}", `${o}`), [o, c]), { columnIndexBuffer: B, focusedCell: Y, gridMap: M, handleClick: ee, handleKeyDown: W, role: q, subscribe: le } = tn(), ye = n + B, te = `1-${ye}`, V = () => {
    ee(te);
  }, ie = (be) => {
    var ne, ce;
    if (q === "grid") {
      if (be.key.length === 1 && /[a-zA-Z0-9]/.test(be.key)) {
        (ne = g.current) == null || ne.focus();
        return;
      }
      switch (be.key) {
        case "Enter":
          be.preventDefault(), (ce = g.current) == null || ce.focus();
          break;
      }
      W({ e: be, keyboardFocusId: te, rowIndex: 1, columnIndex: ye });
    }
  }, Se = (be) => {
    le({ id: te, node: be });
  }, Be = q !== "grid" ? void 0 : Y === te ? 0 : -1, we = (be) => {
    var ne, ce;
    switch (be.key) {
      case "ArrowLeft":
      case "ArrowRight":
      case "ArrowDown":
      case "ArrowUp":
        be.stopPropagation();
        break;
      case "Tab":
        if (q !== "grid" || x === "")
          return;
        be.preventDefault(), (ne = N.current) == null || ne.focus();
        break;
      case "Enter":
      case "Escape":
        if (be.preventDefault(), q !== "grid")
          return;
        be.stopPropagation(), (ce = M.current.get(te)) == null || ce.focus();
        break;
    }
  }, Te = (be) => {
    var ne, ce, X;
    switch (be.key) {
      case "Enter":
        be.preventDefault(), z(), (ne = g.current) == null || ne.focus();
        break;
      case "Tab":
        if (q !== "grid")
          return;
        be.preventDefault(), (ce = g.current) == null || ce.focus();
        break;
      case "Escape":
        if (q !== "grid")
          return;
        be.preventDefault(), (X = M.current.get(te)) == null || X.focus();
        break;
    }
  };
  return /* @__PURE__ */ i(
    "div",
    {
      className: T,
      "data-col": n,
      onClick: V,
      onKeyDown: ie,
      ref: Se,
      role: "columnheader",
      scope: "col",
      tabIndex: Be,
      style: {
        ...f(t, m, u),
        ...w(_, v)
      },
      children: /* @__PURE__ */ i("div", { className: I, role: "search", children: /* @__PURE__ */ L("div", { className: Ke.wrapper, children: [
        /* @__PURE__ */ i(
          "svg",
          {
            className: k,
            viewBox: "0 0 32 32",
            "aria-hidden": "true",
            focusable: "false",
            dangerouslySetInnerHTML: { __html: Eo({ pathOnly: !0 }) }
          }
        ),
        /* @__PURE__ */ i(
          "input",
          {
            type: "search",
            className: P,
            autoComplete: "off",
            "aria-label": F(),
            value: x,
            onChange: G,
            onKeyDown: we,
            disabled: !s,
            tabIndex: q === "grid" ? -1 : void 0,
            ref: g
          }
        ),
        /* @__PURE__ */ i("div", { className: Ke.actionGroup, children: /* @__PURE__ */ i(
          "button",
          {
            className: K,
            type: "button",
            "aria-label": R(),
            onClick: z,
            onKeyDown: Te,
            tabIndex: q === "grid" ? -1 : void 0,
            ref: N,
            children: /* @__PURE__ */ i(
              "svg",
              {
                className: xe.base,
                viewBox: "0 0 32 32",
                "aria-hidden": "true",
                focusable: "false",
                dangerouslySetInnerHTML: {
                  __html: Mr({ pathOnly: !0 })
                }
              }
            )
          }
        ) })
      ] }) })
    }
  );
};
Fo.displayName = "DDSTableHeadFilterCell";
const Bs = (e) => {
  const { className: t, columnIndex: n, kind: r, rowIndex: s, ...a } = e, { columnIndexBuffer: o, focusedCell: l, handleClick: c, handleKeyDown: m, role: u, subscribe: d } = tn(), { isColumnPinnedStart: h, pinnable: p, pinState: y, pinStatePosition: _ } = nn(), { getCellPinStyles: v } = bn({
    columnIndex: n
  }), f = r === "expandable" ? 0 : o - 1, w = `${s}-${f}`, D = () => {
    c(w);
  }, C = (N) => {
    m({ e: N, keyboardFocusId: w, rowIndex: s, columnIndex: f });
  }, x = (N) => {
    d({ id: w, node: N });
  }, b = u !== "grid" ? void 0 : l === w ? 0 : -1, g = S(
    Ye.base,
    {
      [Ye.expandableCell]: r === "expandable",
      [Ye.selectableCell]: r === "selectable",
      [it.pin.base]: p && h(n)
    },
    t
  );
  return /* @__PURE__ */ i(
    "div",
    {
      ...a,
      className: g,
      onClick: u === "grid" ? D : void 0,
      onKeyDown: C,
      ref: x,
      role: "columnheader",
      tabIndex: b,
      style: v(y, _)
    }
  );
};
Bs.displayName = "DDSTableHeadEmptyCell";
const Ro = {
  base: `${$e}tr`
}, zo = (e) => {
  const { columns: t, componentKey: n, localization: r, expandableRows: s } = e, { selectableRows: a } = Yn();
  return /* @__PURE__ */ L("div", { className: Ro.base, "data-head-row": 1, role: "row", children: [
    s && /* @__PURE__ */ i(Bs, { columnIndex: -2, kind: "expandable", rowIndex: 1 }),
    a && /* @__PURE__ */ i(Bs, { columnIndex: -1, kind: "selectable", rowIndex: 1 }),
    t.map((o, l) => {
      const c = `head-filter-cell-${l}-${n}`;
      return /* @__PURE__ */ i(
        Fo,
        {
          column: o,
          columnIndex: l,
          localization: r
        },
        c
      );
    })
  ] });
};
zo.displayName = "DDSTableHeadFilterRow";
const Rt = {
  ...it,
  srOnly: "dds__table--sr-only",
  thActionMenuSortLabel: "dds__th__action__sort__label"
}, Bc = {
  // Rows
  ariaRows: Qe.ariaRows,
  // Without rows
  noRowsTitle: ba.title,
  noRowsDescription: ba.description,
  // Column filter
  columnFilterAriaLabel: Qe.columnFilterAriaLabel,
  columnFilterClearAriaLabel: Qe.columnFilterClearAriaLabel,
  columnFilterClearButtonAvailable: Qe.columnFilterClearButtonAvailable,
  columnFilterClearButtonHidden: Qe.columnFilterClearButtonHidden,
  // Pin
  pinColumn: Qe.pinColumn,
  unpinColumn: Qe.unpinColumn,
  // Sort
  srSortChange: Qe.changeSort,
  sortLabelAscending: er.ascending,
  sortLabelDescending: er.descending,
  sortLabelUnsorted: er.unsorted,
  // Search
  searchPlaceholder: Qe.searchPlaceholder,
  srSearchClearButtonAvailable: $s.srClearButtonAvailable,
  srSearchClearButtonHidden: $s.srClearButtonHidden,
  srSearchClearButtonLabel: $s.srClearButtonText,
  // Selectable rows
  selectedRowsTagLabel: Qe.selectedRowsTagLabel.other,
  srSelectedRowsTagDismissLabel: Qe.selectedRowsTagDismissAriaLabel,
  srSelectAllLabel: Qe.selectAllLabel,
  srDeselectAllLabel: Qe.deselectAllLabel,
  srSelectableCheckboxSelectLabel: Qe.selectableCheckboxLabelSelect,
  srSelectableCheckboxDeselectLabel: Qe.selectableCheckboxLabelDeselect,
  // Expandable rows
  srExpandRow: Qe.expandRow,
  srCollapseRow: Qe.collapseRow,
  // Loading
  srLoadingLabel: Qe.srLoadingLabel
}, _a = (e = {}) => Ze({ ...e, path: '<path d="M28 15.020l-10.94 12.52v-27.54h-2.12v27.54l-10.94-12.52-1.6 1.4 13.6 15.58 13.58-15.58z"/>' }), Oc = (e = {}) => Ze({ ...e, path: '<path d="M29.58 15.58l-13.58-15.58-13.58 15.58 1.6 1.4 10.92-12.52v27.54h2.12v-27.54l10.94 12.52z" />' }), Ac = (e = {}) => Ze({ ...e, path: '<path d="M14 15H4v2h10v-2ZM18 15v2h10v-2H18Z" />' }), Bo = (e = {}) => Ze({ ...e, path: '<path d="M14.34 21.66h3.32v3.34h-3.32zM14.34 14.34h3.32v3.32h-3.32zM14.34 7h3.32v3.34h-3.32z"></path>' }), Hc = (e = {}) => Ze({ ...e, path: '<path d="M19.82 0L16.22 3.54L16.94 7.08L12.14 11.82L7.2 9.12C6.83444 8.9153 6.4184 8.81822 6 8.82C5.38766 8.83494 4.79814 9.07218 4.36 9.5L1.18 12.72L9.32 20.72L0.32 29.88L0 32L2.12 31.64L11.12 22.54L19.12 30.4L22.38 27.18C22.7394 26.8356 22.974 26.3812 23.0464 25.8886C23.1188 25.396 23.025 24.8934 22.78 24.46L20 19.58L24.82 14.84L28.4 15.56L32 12L19.82 0ZM27.7 13.24L24.12 12.54L17.34 19.22L20.86 25.48C20.8798 25.5096 20.8904 25.5444 20.8904 25.58C20.8904 25.6156 20.8798 25.6504 20.86 25.68L19.12 27.38L4.24 12.72L6 11.02L12.52 14.46L19.3 7.78L19.06 6.66L18.58 4.24L19.82 3.02L28.94 12L27.7 13.22V13.24Z"/>' }), Kc = (e = {}) => Ze({ ...e, path: `
        <path d="m 12.653055,11.363055 1.81,1.23 4.86,-4.7900003 -0.24,-1.12 -0.48,-2.42 1.24,-1.22 9.12,8.9800003 -1.24,1.22 v 0.02 l -3.58,-0.7 -3.95,3.89 1.8,1.22 2.85,-2.81 3.58,0.72 3.6,-3.56 -12.18,-12.00000025 -3.6,3.53999995 0.72,3.54 z" />
        <path d="m 20.083055,23.703055 -0.34,-0.24 1.14,2 c 0.0198,0.0296 0.0304,0.0644 0.0304,0.1 0,0.0356 -0.0106,0.0704 -0.0304,0.1 l -1.74,1.7 -14.0000003,-13.79002 -2.88,-1.9 -1.06,1.07 8.14,8.00002 -8.99999995,9.16 -0.32,2.12 2.11999995,-0.36 9.0000003,-9.1 8,7.86 3.26,-3.22 c 0.358,-0.3454 0.5934,-0.7984 0.67,-1.29 0,-0.06 0,-0.13 0,-0.19 z" />
        <path d="M 19.763055,21.023055 0.02305475,7.7230547 l 1.15999995,-1.7 30.8400003,20.8200003 -1.16,1.7 -9.72,-6.52 z" />
    ` }), Oo = (e) => {
  const { column: t, columnIndex: n, localization: r } = e, { className: s, id: a, value: o, ...l } = t;
  delete l.filter, delete l.filterParams, delete l.fit, delete l.maxWidth, delete l.minWidth, delete l.pinParams, delete l.render, delete l.sortBy, delete l.sortCallback, delete l.width;
  const { fitColumnsState: c, shouldUpdateFit: m } = Hs(), {
    isColumnPinnable: u,
    isColumnPinnedAnchor: d,
    isColumnPinnedEnd: h,
    isColumnPinnedStart: p,
    pinnable: y,
    pinState: _,
    pinStatePosition: v,
    togglePin: f
  } = nn(), { getCellWidthStyles: w, getCellPinStyles: D } = bn({
    columnIndex: n
  }), C = !!t.sortBy, { setColumnSort: x, sortedColumn: b } = Er(), g = E(null), N = ve(() => b && b.columnId === a && b.sortBy !== "unsorted" ? b.sortBy : "none", [b, a]), $ = ae(
    (V) => {
      const ie = V.pop();
      x(a, ie);
    },
    [a, x]
  ), T = ve(() => a === (b == null ? void 0 : b.columnId) ? [b.sortBy] : [], [b, a]), I = () => {
    var V;
    (V = g.current) == null || V.close();
  }, k = () => {
    var V;
    f(n), (V = g.current) == null || V.close();
  }, { columnIndexBuffer: P, focusedCell: K, handleClick: G, handleKeyDown: z, role: F, subscribe: R } = tn(), B = n + P, Y = `0-${B}`, M = () => {
    G(Y);
  }, ee = (V) => {
    z({ e: V, keyboardFocusId: Y, rowIndex: 0, columnIndex: B });
  }, W = (V) => {
    R({ id: Y, node: V });
  }, q = F !== "grid" ? void 0 : K === Y ? 0 : -1, le = S(
    Ye.base,
    Ye.withAction,
    {
      [Rt.pin.base]: y && (p(n) || h(n)),
      [Rt.pin.direction.start.pinned]: y && d(n) && p(n),
      [Rt.pin.direction.end.pinned]: y && d(n) && h(n)
    },
    s
  ), ye = S(xe.base, Ye.actionButton.icon), te = S(xe.base, Ye.sortIcon);
  return /* @__PURE__ */ i(
    "div",
    {
      ...l,
      className: le,
      "data-col": n,
      "aria-sort": N,
      role: "columnheader",
      id: a.toString(),
      style: {
        ...w(t, c, m),
        ...D(_, v)
      },
      children: /* @__PURE__ */ L(
        wr,
        {
          placement: "bottom-end",
          onSelectionChange: $,
          openOnArrowDown: !1,
          selectedOptions: T,
          ref: g,
          trigger: /* @__PURE__ */ L(
            "button",
            {
              className: Ye.actionButton.rest,
              onClick: F === "grid" ? M : void 0,
              onKeyDown: ee,
              ref: W,
              tabIndex: q,
              children: [
                /* @__PURE__ */ i(
                  "svg",
                  {
                    className: te,
                    viewBox: "0 0 32 32",
                    "aria-hidden": "true",
                    focusable: "false",
                    dangerouslySetInnerHTML: { __html: _a({ pathOnly: !0 }) }
                  }
                ),
                /* @__PURE__ */ i("span", { className: Ye.actionButton.label, children: o }),
                /* @__PURE__ */ i(
                  "svg",
                  {
                    viewBox: "0 0 32 32",
                    "aria-hidden": "true",
                    focusable: "false",
                    className: ye,
                    dangerouslySetInnerHTML: { __html: Bo({ pathOnly: !0 }) }
                  }
                )
              ]
            }
          ),
          children: [
            C && /* @__PURE__ */ L(en, { children: [
              /* @__PURE__ */ i(ds, { value: "unsorted", onClick: I, children: /* @__PURE__ */ L("span", { className: Rt.thActionMenuSortLabel, children: [
                /* @__PURE__ */ i(
                  "svg",
                  {
                    className: xe.base,
                    viewBox: "0 0 32 32",
                    "aria-hidden": "true",
                    focusable: "false",
                    dangerouslySetInnerHTML: {
                      __html: Ac({ pathOnly: !0 })
                    }
                  }
                ),
                r.sortLabelUnsorted
              ] }) }),
              /* @__PURE__ */ i(ds, { value: "ascending", onClick: I, children: /* @__PURE__ */ L("span", { className: Rt.thActionMenuSortLabel, children: [
                /* @__PURE__ */ i(
                  "svg",
                  {
                    className: xe.base,
                    viewBox: "0 0 32 32",
                    "aria-hidden": "true",
                    focusable: "false",
                    dangerouslySetInnerHTML: {
                      __html: Oc({ pathOnly: !0 })
                    }
                  }
                ),
                r.sortLabelAscending
              ] }) }),
              /* @__PURE__ */ i(ds, { value: "descending", onClick: I, children: /* @__PURE__ */ L("span", { className: Rt.thActionMenuSortLabel, children: [
                /* @__PURE__ */ i(
                  "svg",
                  {
                    className: xe.base,
                    viewBox: "0 0 32 32",
                    "aria-hidden": "true",
                    focusable: "false",
                    dangerouslySetInnerHTML: {
                      __html: _a({ pathOnly: !0 })
                    }
                  }
                ),
                r.sortLabelDescending
              ] }) })
            ] }),
            C && u(n) && /* @__PURE__ */ i(Fa, {}),
            u(n) && /* @__PURE__ */ i(Ea, { onClick: k, children: /* @__PURE__ */ L("span", { className: Rt.thActionMenuSortLabel, children: [
              /* @__PURE__ */ i(
                "svg",
                {
                  className: xe.base,
                  viewBox: "0 0 32 32",
                  "aria-hidden": "true",
                  focusable: "false",
                  dangerouslySetInnerHTML: {
                    __html: d(n) ? Kc({ pathOnly: !0 }) : Hc({ pathOnly: !0 })
                  }
                }
              ),
              d(n) ? r.unpinColumn : r.pinColumn
            ] }) })
          ]
        }
      )
    }
  );
};
Oo.displayName = "DDSTableHeadActionCell";
const Ao = (e) => {
  const { column: t, columnIndex: n } = e, { className: r, id: s, value: a, ...o } = t;
  delete o.filter, delete o.filterParams, delete o.fit, delete o.maxWidth, delete o.minWidth, delete o.pinParams, delete o.render, delete o.sortBy, delete o.sortCallback, delete o.width;
  const { fitColumnsState: l, shouldUpdateFit: c } = Hs(), {
    isColumnPinnedAnchor: m,
    isColumnPinnedEnd: u,
    isColumnPinnedStart: d,
    pinnable: h,
    pinState: p,
    pinStatePosition: y
  } = nn(), { getCellWidthStyles: _, getCellPinStyles: v } = bn({
    columnIndex: n
  }), { columnIndexBuffer: f, focusedCell: w, handleClick: D, handleKeyDown: C, role: x, subscribe: b } = tn(), g = n + f, N = `0-${g}`, $ = () => {
    D(N);
  }, T = (K) => {
    C({ e: K, keyboardFocusId: N, rowIndex: 0, columnIndex: g });
  }, I = (K) => {
    b({ id: N, node: K });
  }, k = S(
    Ye.base,
    {
      [it.pin.base]: h && (d(n) || u(n)),
      [it.pin.direction.start.pinned]: h && m(n) && d(n),
      [it.pin.direction.end.pinned]: h && m(n) && u(n)
    },
    r
  ), P = x !== "grid" ? void 0 : w === N ? 0 : -1;
  return /* @__PURE__ */ i(
    "div",
    {
      ...o,
      className: k,
      "data-col": n,
      id: s.toString(),
      onClick: x === "grid" ? $ : void 0,
      onKeyDown: T,
      ref: I,
      role: "columnheader",
      tabIndex: P,
      style: {
        ..._(t, l, c),
        ...v(p, y)
      },
      children: /* @__PURE__ */ i("span", { className: it.cell, children: a })
    }
  );
};
Ao.displayName = "DDSTableHeadCell";
const Ho = (e) => {
  const { className: t, columnIndex: n, localization: r, ...s } = e, { columnIndexBuffer: a, focusedCell: o, handleClick: l, handleKeyDown: c, role: m, subscribe: u } = tn(), { handleOnSelectAll: d, isFullyChecked: h, isIndeterminate: p } = Yn(), { isColumnPinnedStart: y, pinnable: _, pinState: v, pinStatePosition: f } = nn(), { getCellPinStyles: w } = bn({ columnIndex: n }), D = 0, C = a - 1, x = `${D}-${C}`, b = () => {
    l(x);
  }, g = (I) => {
    switch (I.key) {
      case " ":
        d();
        break;
    }
    c({
      e: I,
      keyboardFocusId: x,
      rowIndex: D,
      columnIndex: C
    });
  }, N = (I) => {
    u({ id: x, node: I });
  }, $ = m !== "grid" ? void 0 : o === x ? 0 : -1, T = S(
    Ye.base,
    Ye.selectableCell,
    {
      [it.pin.base]: _ && y(n)
    },
    t
  );
  return /* @__PURE__ */ i(
    "div",
    {
      ...s,
      className: T,
      onClick: m === "grid" ? b : void 0,
      onKeyDown: m === "grid" ? g : void 0,
      ref: N,
      tabIndex: $,
      "aria-label": m === "grid" ? r == null ? void 0 : r.srSelectAllLabel : void 0,
      style: w(v, f),
      children: /* @__PURE__ */ i(
        xr,
        {
          size: "sm",
          checked: h,
          indeterminate: p || void 0,
          onChange: d,
          tabIndex: m === "grid" ? -1 : 0,
          "aria-label": m === "grid" ? r == null ? void 0 : r.srSelectAllLabel : void 0
        }
      )
    }
  );
};
Ho.displayName = "DDSTableHeadSelectableCell";
const Ko = (e) => {
  const { columns: t, componentKey: n, expandableRows: r, localization: s } = e, { selectableRows: a } = Yn(), { isColumnPinnable: o, pinnable: l } = nn();
  return /* @__PURE__ */ L("div", { className: Ro.base, "data-head-row": 0, role: "row", children: [
    r && /* @__PURE__ */ i(Bs, { columnIndex: -2, rowIndex: 0, kind: "expandable" }),
    a && /* @__PURE__ */ i(Ho, { columnIndex: -1, localization: s }),
    t.map((c, m) => {
      const u = `head-cell-${m}-${n}`;
      return c.sortBy || l && o(m) ? /* @__PURE__ */ i(
        Oo,
        {
          column: c,
          columnIndex: m,
          localization: s
        },
        u
      ) : /* @__PURE__ */ i(Ao, { column: c, columnIndex: m }, u);
    })
  ] });
};
Ko.displayName = "DDSTableHeadRow";
const Vc = {
  base: `${$e}thead`
}, Vo = (e) => {
  const { columnFilter: t, columns: n, componentKey: r, expandableRows: s, localization: a } = e;
  return /* @__PURE__ */ L("div", { className: Vc.base, role: "rowgroup", children: [
    /* @__PURE__ */ i(
      Ko,
      {
        columns: n,
        componentKey: r,
        expandableRows: s,
        localization: a
      }
    ),
    t && /* @__PURE__ */ i(
      zo,
      {
        columns: n,
        componentKey: r,
        expandableRows: s,
        localization: a
      }
    )
  ] });
};
Vo.displayName = "DDSTableHead";
const Wc = (e) => {
  const { columns: t } = e;
  return {
    columnsSchema: ve(
      () => t.reduce((r, s, a) => (r.push(
        A.undefined(s.id) ? { ...s, id: a, index: a } : { ...s, id: s.id, index: a }
      ), r), []),
      [t]
    )
  };
}, Uc = (e) => {
  const { columnsSchema: t, dataSourceData: n, isLoadingData: r, tableRef: s } = e, [a, o] = U(""), [l, c] = U(!1), [m, u] = U({}), d = ve(() => t.filter((v) => v.fit), [t]), h = ve(
    () => d.reduce((v, f) => (v += f.id.toString(), v), ""),
    [d]
  ), p = !!d.length, y = h === a, _ = !r && n.length > 0;
  return h !== a && _ && (c(!0), o(h)), Q(() => {
    if (l) {
      const v = {};
      d.forEach((f) => {
        if (!s.current || f.width !== void 0)
          return;
        const w = Array.from(
          s.current.querySelectorAll(
            `.dds__th[data-col='${f.index}']:not(.dds__th--column-filter), .dds__td[data-col='${f.index}']`
          )
        );
        let D = 0;
        w.forEach((C) => {
          D = Math.max(C.getBoundingClientRect().width, D);
        }), v[f.index] = D;
      }), u(v), c(!1);
    }
  }, [d, l, s]), { fitColumnsState: m, hasFitColumns: p, isFitColumnsApplied: y, shouldUpdateFit: l };
}, jc = (e) => /* @__PURE__ */ Object.values(e), qc = {
  includes: "INCLUDES"
}, Fr = qc, Yc = /* @__PURE__ */ jc(Fr), Gc = {
  and: "AND",
  or: "OR"
}, Os = Gc, Zc = {
  match: "MATCH",
  operator: "OPERATOR"
}, mn = Zc, yn = "DSFilter";
class wt {
  constructor(t, n, r) {
    if (this._filterSchema = [], this.and = (s) => {
      if (!(s instanceof wt))
        throw new Error(`${yn} and method didn't receive an instance of ${yn}`);
      return this._filterSchema.push({
        type: mn.operator,
        operator: Os.and,
        rules: s._filterSchema
      }), this;
    }, this.or = (s) => {
      if (!(s instanceof wt))
        throw new Error(`${yn} or method didn't receive an instance of ${yn}`);
      return this._filterSchema.push({
        type: mn.operator,
        operator: Os.or,
        rules: s._filterSchema
      }), this;
    }, this.clone = () => {
      const s = (o) => o.map((l) => {
        if (l.type === mn.match)
          return {
            type: l.type,
            rule: { ...l.rule }
          };
        if (l.type === mn.operator)
          return {
            type: l.type,
            operator: l.operator,
            rules: s(l.rules)
          };
      }), a = new wt(this._rule.columnId, this._rule.matcher, this._rule.value);
      return a.filterSchema = s(this.filterSchema), a;
    }, !A.string(t) && !A.number(t))
      throw new Error(`${yn} missing the property column`);
    if (!n)
      throw new Error(`${yn} missing the property matcher`);
    if (!Yc.includes(n) && typeof n != "function")
      throw new Error(`${yn} doesn't support the provided matcher property`);
    this._rule = { columnId: t, matcher: n, value: r }, this._filterSchema.push({ type: mn.match, rule: this._rule });
  }
  get filterSchema() {
    return this._filterSchema;
  }
  set filterSchema(t) {
    this._filterSchema = t;
  }
  // We need the PURE here to tell bundlers that this function can be tree-shaken, even though it is static
  // In order to use the PURE, this function and the includes cannot be an arrow functions
  static match(t, n, r) {
    return new wt(t, n, r);
  }
  static includes(t, n) {
    return new wt(t, Fr.includes, n);
  }
}
const Xc = (e, t, n) => e.filter((r) => gr(r, t, n.filterSchema)), gr = (e, t, n) => n.reduce(
  (r, s) => {
    if (s.type === mn.match)
      return Jc(e, t, s.rule);
    if (s.type === mn.operator && s.operator === Os.and)
      return r && gr(e, t, s.rules);
    if (s.type === mn.operator && s.operator === Os.or)
      return r || gr(e, t, s.rules);
  },
  !0
), Jc = (e, t, n) => {
  const r = t.findIndex((s) => s.id === n.columnId);
  if (r === -1)
    return fe.error(`The DataSource doesn't contain the column with id: ${n.columnId}`), !1;
  if (typeof n.matcher == "function")
    return n.matcher(
      e.columns[r].value.toString().toLowerCase(),
      n.value.toString().toLowerCase()
    );
  switch (n.matcher) {
    case Fr.includes:
      return e.columns[r].value.toString().toLowerCase().includes(n.value.toString().toLowerCase());
    default:
      return !1;
  }
}, On = {
  ascending: "ascending",
  descending: "descending",
  unsorted: "unsorted"
};
class Wo {
  constructor(t) {
    this._data = [], this._totalItems = 0, this._columns = [], this._collator = new Intl.Collator(), this.getData = (n) => Promise.resolve([]), this.hasColumn = (n) => this._columns.find((r) => r.id === n), this.getColumn = (n) => this._columns.find((r) => r.id === n), this.getColumnIndex = (n) => this._columns.findIndex((r) => r.id === n), this.getRow = (n, r) => this._data.find((s) => s[n] === r), this.DSFilter = wt, this._totalItems = t.totalItems, this._columns = t.columns, this._sort = t.sort, this._filter = t.filter, this._filters = t.filters, this._search = t.search, this._collator = t.collator;
  }
  get data() {
    return this._data;
  }
  set data(t) {
    this._data = t;
  }
  get totalItems() {
    return this._totalItems;
  }
  set totalItems(t) {
    A.number(t) && (this._totalItems = t);
  }
  get columns() {
    return this._columns;
  }
  set columns(t) {
    this._columns = t;
  }
  get filter() {
    return this._filter;
  }
  set filter(t) {
    if (!(t instanceof wt) && typeof t < "u" && t !== null) {
      fe.warn("DataSource invalid filter");
      return;
    }
    this._filter = t;
  }
  get filters() {
    return this._filters;
  }
  set filters(t) {
    this._filters = t;
  }
  get search() {
    return this._search;
  }
  set search(t) {
    this._search = t;
  }
  get sort() {
    return this._sort;
  }
  set sort(t) {
    if (t != null && t.sortBy && !On[t == null ? void 0 : t.sortBy]) {
      fe.warn("DataSource invalid sort sortBy");
      return;
    }
    if (t != null && t.sortBy && !this.hasColumn(t == null ? void 0 : t.columnId)) {
      fe.warn("DataSource invalid sort columnId");
      return;
    }
    this._sort = t;
  }
}
class Qc extends Wo {
  constructor(t) {
    super(t), this.getData = ({
      currentPage: n,
      pageSize: r,
      fetchData: s
    }) => {
      const a = {
        currentPage: n,
        pageSize: r,
        sort: this.sort,
        filter: this._filter,
        filters: this._filters,
        search: this._search
      };
      this._currentPromise && this._currentPromise.cancel();
      try {
        return this._data = [], this._currentPromise = ed(
          s ? s(a) : this._fetchData(a)
        ), this._currentPromise.then((o) => ((!("data" in o) || !("totalItems" in o)) && (fe.warn("fetchData must return an object containing { data, totalItems }."), this._totalItems = 0, Promise.resolve([])), A.array(o.data) || (fe.warn("fetchData data must be an array."), this._totalItems = 0, Promise.resolve([])), A.number(o.totalItems) || (fe.warn("fetchData totalItems must be a number."), this._totalItems = 0, Promise.resolve([])), this._totalItems = o.totalItems, this._data = o.data, o.data));
      } catch (o) {
        return fe.warn(o), this._totalItems = 0, Promise.resolve([]);
      }
    }, this._fetchData = t.fetchData;
  }
  get data() {
    return console.warn("DataSourceAsync invalid property to access"), [];
  }
  set data(t) {
    console.warn("DataSourceAsync invalid property to access");
  }
}
const ed = (e) => {
  const t = new Promise((n, r) => (e.__completed = !1, e.__cancelled = !1, e.then(
    (s) => {
      e.__cancelled || (e.__completed = !0, n(s));
    },
    (s) => {
      e.__cancelled || (e.__completed = !0, r(s));
    }
  )));
  return t.cancel = () => {
    e.__completed || (e.__cancelled = !0);
  }, t;
}, td = /* @__PURE__ */ new Intl.Collator(void 0, {
  numeric: !0
});
function ga(e) {
  return A.object(e) && A.array(e.columns);
}
const nd = (e = 0, t = On.unsorted, n = td) => (r, s) => {
  const a = ga(r) ? r.columns : r, o = ga(s) ? s.columns : s;
  if (!A.number(e) || !On[t] || !A.array(a) || !A.array(o) || !A.object(a[e]) || !A.object(o[e]))
    return 0;
  const l = a[e].value, c = o[e].value, m = n.compare(l, c);
  return m === 0 || t === On.unsorted ? 0 : t === On.descending ? m > 0 ? -1 : 1 : m > 0 ? 1 : -1;
};
class sd extends Wo {
  constructor(t) {
    super(t), this._computedData = [], this.setComputedData = () => {
      if (this._filter ? this._computedData = Xc([...this._data], this._columns, this._filter) : this._computedData = [...this._data], this._sort) {
        const n = this.getColumn(this._sort.columnId), r = this.getColumnIndex(this._sort.columnId), s = (n == null ? void 0 : n.sortCallback) || nd;
        this._computedData = [...this._computedData].sort(
          s(r, this._sort.sortBy, this._collator)
        );
      }
      this._totalItems = this._computedData.length;
    }, this.getData = ({
      currentPage: n,
      pageSize: r
    }) => {
      let s = [...this._computedData];
      if (n !== void 0 && r !== void 0) {
        const a = (n - 1) * r, o = n * r;
        s = s.slice(a, o);
      }
      return Promise.resolve(s);
    }, this._data = t.data, this.setComputedData();
  }
  get data() {
    return this._data;
  }
  set data(t) {
    A.array(t) && (this._data = t, this.setComputedData());
  }
  get filter() {
    return this._filter;
  }
  set filter(t) {
    if (!(t instanceof wt) && typeof t < "u" && t !== null) {
      fe.warn("DataSource invalid filter");
      return;
    }
    this._filter = t, this.setComputedData();
  }
  set sort(t) {
    if (t != null && t.sortBy && !On[t == null ? void 0 : t.sortBy]) {
      fe.warn("DataSource invalid sort sortBy");
      return;
    }
    if (t != null && t.sortBy && !this.hasColumn(t == null ? void 0 : t.columnId)) {
      fe.warn("DataSource invalid sort columnId");
      return;
    }
    this._sort = t, this.setComputedData();
  }
  get computedData() {
    return this._computedData;
  }
}
const rd = (e) => {
  const {
    columnFilter: t,
    columnsSchema: n,
    data: r,
    dataSource: s,
    pagination: a,
    tableRef: o
  } = e, l = !!s, [c, m] = U(!!l), u = ae(() => n.reduce(
    (k, P) => {
      var K;
      return t && P.filter !== !1 && ((K = P.filterParams) != null && K.value) && k.set(P.id, P.filterParams.value), k;
    },
    /* @__PURE__ */ new Map()
  ), [t, n]), [d, h] = U(""), [p, y] = U(
    u()
  ), _ = ae(() => {
    const k = Array.from(p.entries()).reduce((K, [G, z]) => (K ? K.and(wt.includes(G, z)) : K = wt.includes(G, z), K), void 0);
    let P = null;
    if (d != null && d.length && n.forEach(({ id: K }) => {
      P ? P.or(wt.includes(K, d)) : P = wt.includes(K, d);
    }), P && k)
      return P.and(k);
    if (P)
      return P;
    if (k)
      return k;
  }, [n, p, d]), v = (k, P) => {
    y((K) => {
      const G = new Map(K);
      return P ? G.set(k, P) : G.delete(k), g.current.filters = Array.from(G, ([z, F]) => ({
        columnId: z,
        value: F
      })), G;
    });
  }, f = ae(() => {
    const k = n.find(
      (P) => P.sortBy && P.sortBy !== "unsorted"
    );
    if (k)
      return {
        columnId: k.id,
        sortBy: k.sortBy
      };
  }, [n]), w = (k) => {
    g.current.search = k, h(k);
  }, [D, C] = U(
    f()
  ), x = (k, P) => {
    C(P ? { columnId: k, sortBy: P } : void 0);
  }, b = E(!0), g = E(
    l ? new Qc({
      data: [],
      columns: n,
      // React table is using the new approach in the DataSourceAsyns
      // passing the fetchData as a parameter of the `getData` method
      fetchData: async () => ({ data: [], totalItems: 0 }),
      filter: _(),
      totalItems: 0,
      sort: D
    }) : new sd({
      data: r || [],
      columns: n,
      filter: _(),
      totalItems: r ? r.length : 0,
      sort: D
    })
  ), N = () => {
    l && I();
  }, [$, T] = U([]), I = ae(async () => {
    l && (m(!0), o && o.current && (o.current.scrollTop = 0, o.current.style.overflow = "hidden"));
    const k = await g.current.getData({
      currentPage: (a == null ? void 0 : a.currentPage) || 1,
      pageSize: a != null && a.pageSize ? a.pageSize : l ? 0 : r ? r.length : 0,
      fetchData: s != null && s.fetchData ? s.fetchData : void 0
    });
    T(k), a != null && a.onTotalItemsChange && (a == null || a.onTotalItemsChange(g.current.totalItems)), l && (m(!1), o && o.current && (o.current.style.overflow = "auto"));
  }, [r, s, l, a]);
  return Q(() => {
    b.current || (g.current.columns = n, y(u()), C(f()));
  }, [n, u, f]), Q(() => {
    if (b.current) {
      b.current = !1, I();
      return;
    }
    g.current.filter = _(), g.current.sort = D, l || (g.current.data = r || []), I();
  }, [
    p,
    r,
    I,
    _,
    l,
    D,
    d
  ]), {
    columnFilter: p,
    dataSourceData: $,
    isLoadingData: c,
    sortedColumn: D,
    setColumnFilter: v,
    setColumnSort: x,
    setSearch: w,
    refresh: N
  };
}, ad = (e) => {
  const { columnFilter: t, dataSourceData: n, expandableRows: r, selectableRows: s } = e, a = t ? 2 : 1, o = r && s ? 2 : r || s ? 1 : 0, [l, c] = U("0-0"), [m, u] = U(l), d = E(/* @__PURE__ */ new Map()), h = E(!0), p = ae(
    (v) => {
      u(l), c(v);
    },
    [l]
  ), y = ae(
    ({ e: v, keyboardFocusId: f, rowIndex: w, columnIndex: D }) => {
      switch (v.key) {
        case "ArrowLeft":
          {
            if (v.preventDefault(), f.includes("expandable-row"))
              return;
            const C = D - 1, x = `${w}-${C}`, b = d.current.get(x);
            if (!b)
              return;
            b.focus(), u(l), c(x);
          }
          break;
        case "ArrowRight":
          {
            if (v.preventDefault(), f.includes("expandable-row"))
              return;
            const C = D + 1, x = `${w}-${C}`, b = d.current.get(x);
            if (!b)
              return;
            b.focus(), u(l), c(x);
          }
          break;
        case "ArrowUp":
          {
            if (v.preventDefault(), f.includes("expandable-row")) {
              const $ = parseInt(
                m.split("-")[1]
              ), T = `${w}-${$}`, I = d.current.get(T);
              I == null || I.focus(), u(l), c(T);
              return;
            }
            const C = w - 1, x = `${C}-0-expandable-row`, b = d.current.get(
              x
            );
            if (b) {
              b.focus(), u(l), c(x);
              return;
            }
            const g = `${C}-${D}`, N = d.current.get(g);
            if (N) {
              N.focus(), u(l), c(g);
              return;
            }
          }
          break;
        case "ArrowDown":
          {
            if (v.preventDefault(), !f.includes("expandable-row")) {
              const N = `${w}-0-expandable-row`, $ = d.current.get(
                N
              );
              if ($) {
                $.focus(), u(l), c(N);
                return;
              }
            }
            let C = D;
            f.includes("expandable-row") && (C = parseInt(m.split("-")[1]));
            const b = `${w + 1}-${C}`, g = d.current.get(b);
            g && (g.focus(), u(l), c(b));
          }
          break;
        case "Home":
          {
            if (v.preventDefault(), v.ctrlKey) {
              const b = `${a}-0`, g = d.current.get(
                b
              );
              g && (g.focus(), u(l), c(b));
              return;
            }
            if (f.includes("expandable-row"))
              return;
            const C = `${w}-0`, x = d.current.get(C);
            x && (x.focus(), u(l), c(C));
          }
          break;
        case "End":
          {
            if (v.preventDefault(), v.ctrlKey) {
              const b = [
                ...d.current.entries()
              ].reduce((N, [$]) => {
                const [T, I] = N.split("-"), [k, P] = $.split("-");
                return (k > T || P > I) && (N = $), N;
              }, l), g = d.current.get(
                b
              );
              g && (g.focus(), u(l), c(b));
              return;
            }
            if (f.includes("expandable-row"))
              return;
            const C = [...d.current.entries()].reduce(
              (b, [g]) => {
                const [N, $] = b.split("-"), [T, I] = g.split("-");
                return T === N && I > $ && (b = g), b;
              },
              l
            ), x = d.current.get(C);
            x && (x.focus(), u(l), c(C));
          }
          break;
      }
    },
    [a, o, l, m]
  ), _ = ae(({ id: v, node: f }) => {
    f ? d.current.set(v, f) : d.current.delete(v);
  }, []);
  return Q(() => {
    if (h.current) {
      h.current = !1;
      return;
    }
    const v = `${a}-0`, f = d.current.has(v);
    if (l.includes("expandable-row")) {
      const D = l.split("-"), C = D[0], x = D[1], b = `${C}-${x}`;
      if (d.current.has(b)) {
        u(b), c(b);
        return;
      }
    }
    const w = d.current.has(l);
    w || (!w && f && (u(v), c(v)), !w && !f && (u("0-0"), c("0-0")));
  }, [n]), {
    bodyRowIndexBuffer: a,
    columnIndexBuffer: o,
    focusedCell: l,
    gridMap: d,
    handleClick: p,
    handleKeyDown: y,
    subscribe: _
  };
}, va = (e) => {
  if (e.length < 3)
    return;
  const t = e.findIndex(
    (n) => {
      var r;
      return ((r = n.pinParams) == null ? void 0 : r.direction) === br.end;
    }
  );
  return t >= 0 ? t < 3 ? void 0 : t - 3 : e.length - 3;
}, ya = (e, t) => {
  const n = { start: void 0, end: void 0 };
  if (e.length < 3)
    return t == null || t.warn("Table: The pin cannot be initialized in tables with less than 3 columns."), n;
  const r = e.findIndex(
    (a) => {
      var o;
      return ((o = a.pinParams) == null ? void 0 : o.direction) === br.end;
    }
  );
  if (r >= 0) {
    if (r < 2)
      return t == null || t.warn(
        'Table: The column with pinParams: { direction "end" } cannot be added to the first or second column.'
      ), n;
    n.end = r;
  }
  const s = e.reduce((a, o, l) => {
    var c;
    return ((c = o.pinParams) == null ? void 0 : c.direction) === br.start && (a = l), a;
  }, -1);
  if (s >= 0) {
    if (n.end === void 0 && s > e.length - 3)
      return t == null || t.warn(
        'Table: The column with pinParams: { direction "start" } cannot be added to the last 2 columns.'
      ), n;
    if (n.end && n.end - 2 <= s)
      return t == null || t.warn(
        'Table: The column with pinParams: { direction: "start" } must be at least 2 columns aways from the column with pinParams: { direction: "end" }.'
      ), n;
    n.start = s;
  }
  return n;
}, od = (e) => {
  const { columnsSchema: t, expandableRows: n, pinnable: r, selectableRows: s, tableRef: a } = e, [o, l] = U(() => va(t)), [c, m] = U(() => ya(t)), [u, d] = U(""), [h, p] = U({}), y = ve(
    () => t.filter((b) => b.pinParams),
    [t]
  ), _ = ve(
    () => y.reduce((b, g) => {
      var N;
      return b += g.id.toString() + ((N = g.pinParams) == null ? void 0 : N.direction), b;
    }, ""),
    [y]
  );
  _ !== u && (l(va(t)), m(ya(t)), d(_));
  const v = ve(
    () => Sn((b) => {
      if (!r || c.start === void 0 && c.end === void 0) {
        p({});
        return;
      }
      const g = {};
      let N = 0, $ = 0;
      if (n) {
        g[-2] = N;
        const k = b[0].target.querySelector(
          `.${Ye.base}.${Ye.expandableCell}`
        );
        k && ($ = k.getBoundingClientRect().width), N += $;
      }
      let T = 0;
      if (s) {
        g[-1] = N;
        const k = b[0].target.querySelector(
          `.${Ye.base}.${Ye.selectableCell}`
        );
        k && (T = k.getBoundingClientRect().width), N += T;
      }
      let I = 0;
      t.forEach((k) => {
        if (c.start !== void 0 && k.index <= c.start) {
          g[k.index] = N;
          const P = b[0].target.querySelector(
            `.${Ye.base}[data-col="${k.index}"]`
          );
          P && (N = N + P.getBoundingClientRect().width);
        }
      }), [...t].reverse().forEach((k) => {
        if (c.end !== void 0 && k.index >= c.end) {
          g[k.index] = I;
          const P = b[0].target.querySelector(
            `.${Ye.base}[data-col="${k.index}"]`
          );
          P && (I = I + P.getBoundingClientRect().width);
        }
      }), p(g);
    }, 50),
    [t, n, r, c, s]
  );
  Q(() => {
    let b;
    return r && a.current && (b = new ResizeObserver(v), b.observe(a.current)), () => b && b.disconnect && b.disconnect();
  }, [v, r, a]);
  const f = (b) => o !== void 0 && b <= o, w = (b) => c.start === b || c.end === b;
  return {
    isColumnPinnable: f,
    isColumnPinnedAnchor: w,
    isColumnPinnedEnd: (b) => c.end !== void 0 && b >= c.end,
    isColumnPinnedStart: (b) => c.start !== void 0 && b <= c.start,
    pinState: c,
    pinStatePosition: h,
    togglePin: (b) => m({
      start: w(b) ? void 0 : b,
      end: c.end
    })
  };
}, ld = (e) => {
  const {
    dataSourceData: t,
    defaultSelectedRows: n,
    onSelectedRowsChange: r,
    selectableRows: s,
    selectedRows: a
  } = e, [o, l] = Nt(
    a,
    r,
    n,
    [],
    ["selectedRows", "onSelectedRowsChange", "defaultSelectedRows"]
  ), c = ve(() => t ? t.reduce((_, v) => (v.id && o.includes(v.id) && (_ = _ + 1), _), 0) : 0, [t, o]), m = ve(() => t ? t.reduce((_, v) => (v.id && v.selectable !== !1 && (_ = _ + 1), _), 0) : 0, [t]), u = (_, v) => {
    l(v ? o.filter((f) => f !== _) : o.includes(_) ? o.filter((f) => f !== _) : [...o, _]);
  }, d = () => {
    if (t)
      if (p || !y) {
        const _ = t.reduce((v, f) => (f.id && f.selectable !== !1 && !o.includes(f.id) && v.push(f.id), v), []);
        l([...o, ..._]);
      } else
        l(
          o.filter((_) => !t.find((v) => v.id && v.id === _))
        );
  }, h = () => {
    l([]);
  }, p = !!(t && t.length > 0 && c > 0 && c !== m), y = !!(t && t.length > 0 && c === m);
  return {
    clearSelectedRows: h,
    isFullyChecked: y,
    isIndeterminate: p,
    handleOnSelectAll: d,
    handleOnSelectedRowsChange: u,
    selectableRows: s,
    selectedRows: o
  };
}, Uo = (e) => {
  const { bulkActions: t } = e;
  return t;
};
Uo.displayName = "DDSTableBulkActions";
const id = {
  base: "dds__table__ribbon",
  singleLine: "dds__table__ribbon--single-line",
  actionBar: "dds__table__ribbon__action-bar",
  bulkActionsBar: "dds__table__ribbon__bulk-actions-bar",
  breakpoints: {
    480: "dds__table__ribbon--breakpoint-480",
    768: "dds__table__ribbon--breakpoint-768"
  }
}, jo = {
  480: 480,
  768: 768
}, os = {
  ...id,
  bulkActionsOnly: "dds__table__ribbon--bulk-actions-only"
}, sr = `${$e}table__search`, cd = {
  base: sr,
  control: `${sr}__control`,
  icon: `${sr}__icon`
}, rr = cd, qo = (e) => {
  const { localization: t, density: n, ribbonWidth: r, searchParams: s } = e, a = E(), { setSearch: o } = Er(), [l, c] = U((s == null ? void 0 : s.value) || ""), m = () => {
    clearTimeout(a.current), c(""), a.current = setTimeout(() => {
      o("");
    }, _r);
  }, u = (_) => {
    clearTimeout(a.current);
    const v = _.target.value;
    c(v), a.current = setTimeout(() => {
      o(v);
    }, _r);
  }, d = S(xe.base, rr.icon), h = S(Ke.control, rr.control), p = S(Ke.base, rr.base, {
    [Ke.sizes.sm]: n !== "comfy" && r > jo[480]
  }), y = S(
    Xe.base,
    Xe.kinds.tertiary,
    Xe.sizes.mini,
    Xe.withIcon.only,
    Ke.action,
    Ke.actions.clear,
    { [Ke.actions.hide]: l.length === 0 }
  );
  return Q(() => {
    var _;
    return s && ((_ = s.value) != null && _.length) && (c(s.value), o(s.value)), () => {
      clearTimeout(a.current);
    };
  }, [s, o]), /* @__PURE__ */ i("div", { role: "search", className: p, children: /* @__PURE__ */ L("div", { className: Ke.wrapper, children: [
    /* @__PURE__ */ i(
      "svg",
      {
        className: d,
        viewBox: "0 0 32 32",
        "aria-hidden": "true",
        focusable: "false",
        dangerouslySetInnerHTML: { __html: Eo({ pathOnly: !0 }) }
      }
    ),
    /* @__PURE__ */ i(
      "input",
      {
        type: "search",
        autoComplete: "off",
        name: "search",
        value: l,
        onChange: u,
        placeholder: t.searchPlaceholder,
        className: h
      }
    ),
    /* @__PURE__ */ i("div", { className: Ke.actionGroup, children: /* @__PURE__ */ i(
      "button",
      {
        type: "button",
        "aria-label": t.srSearchClearButtonLabel,
        className: y,
        onClick: m,
        children: /* @__PURE__ */ i(
          "svg",
          {
            viewBox: "0 0 32 32",
            "aria-hidden": "true",
            focusable: "false",
            className: xe.base,
            dangerouslySetInnerHTML: {
              __html: Mr({ pathOnly: !0 })
            }
          }
        )
      }
    ) })
  ] }) });
};
qo.displayName = "DDSTableRibbonSearch";
const wa = `${$e}table__selected-rows-tag`, dd = {
  base: `${wa}`,
  visible: `${wa}--visible`
}, Ca = dd, Yo = (e) => {
  const {
    bulkActions: t,
    localization: n,
    density: r,
    onBulkActionsWidthChange: s = Dn,
    search: a,
    searchParams: o
  } = e, { clearSelectedRows: l, selectableRows: c, selectedRows: m } = Yn(), [u, d] = U(0), h = E(null), p = E(null), y = S(Ca.base, {
    [Ca.visible]: c && m.length > 0
  }), _ = !A.undefined(t), v = c && m.length > 0, f = v || _, w = S(os.base, {
    [os.bulkActionsOnly]: f && !a,
    [os.breakpoints[768]]: u < jo[768]
  }), D = {
    srDismiss: n == null ? void 0 : n.srSelectedRowsTagDismissLabel
  }, C = ve(
    () => Sn((b) => {
      !b || !b[0] || !b[0].contentRect || d(b[0].contentRect.width);
    }, 50),
    []
  ), x = ve(
    () => Sn((b) => {
      !b || !b[0] || !b[0].contentRect || s(b[0].contentRect.width);
    }, 50),
    [s]
  );
  return Q(() => {
    if (!p.current)
      return;
    const b = new ResizeObserver(x);
    return b.observe(p.current), () => b.disconnect();
  }, [x]), Q(() => {
    if (!h.current)
      return;
    const b = new ResizeObserver(C);
    return b.observe(h.current), () => b.disconnect();
  }, [C]), /* @__PURE__ */ L("div", { className: w, ref: h, children: [
    a && /* @__PURE__ */ i(
      qo,
      {
        localization: n,
        density: r,
        ribbonWidth: u,
        searchParams: o
      }
    ),
    f && /* @__PURE__ */ L("div", { className: os.actionBar, children: [
      v && /* @__PURE__ */ i(
        ro,
        {
          size: "md",
          color: "gray",
          dismissible: !0,
          onDismissClick: l,
          className: y,
          localization: D,
          children: n == null ? void 0 : n.selectedRowsTagLabel.replace(
            "{count}",
            `${m.length}`
          )
        }
      ),
      _ && /* @__PURE__ */ i("div", { className: os.bulkActionsBar, ref: p, children: /* @__PURE__ */ i(Uo, { bulkActions: t }) })
    ] })
  ] });
};
Yo.displayName = "DDSTableRibbon";
const ud = "dds__empty-state", ar = {
  base: ud,
  icon: "dds__empty-state__icon",
  title: "dds__empty-state__title",
  description: "dds__empty-state__description",
  action: "dds__empty-state__action"
}, md = `${$e}table__aria-live`, pd = {
  base: md
}, fd = pd, Da = `${$e}table__no-rows`, xa = {
  base: Da,
  cell: `${Da}__cell`
}, ms = `${$e}table__loading`, or = `${ms}__wrapper`, Sa = `${ms}__loading-indicator`, Ns = {
  base: ms,
  container: {
    base: `${ms}`,
    centered: `${ms}--centered`
  },
  wrapper: {
    base: or,
    compact: `${or}--compact`,
    sm: `${or}--sm`
  },
  loadingIndicator: {
    base: Sa,
    sm: `${Sa}--sm`
  }
}, hd = he((e, t) => {
  const {
    bulkActions: n,
    className: r,
    columnFilter: s = !1,
    columns: a,
    data: o,
    dataSource: l,
    defaultSelectedRows: c,
    density: m = ha.default,
    expandableRows: u = !1,
    kind: d = fa.grid,
    localization: h,
    noRowsRender: p,
    onSelectedRowsChange: y,
    onBulkActionsWidthChange: _,
    pagination: v,
    pinnable: f = !1,
    role: w = "table",
    search: D = !1,
    searchParams: C,
    selectableRows: x = !1,
    selectedRows: b,
    stickyHeader: g = !1,
    ...N
  } = e, $ = E(Me()).current, T = E(null), I = je(Bc, h), { ariaRows: k, noRowsTitle: P, noRowsDescription: K } = I;
  Q(() => {
    !o && !l && fe.warn(
      'DDSTable: "data" or "dataSource" prop need to be provided to the component.'
    ), (s || D) && v && !v.onTotalItemsChange && fe.warn(
      "DDSTable: When using column filter or search combined with pagination you may need to provide a pagination.onTotalItemsChange callback to be executed when the table changes the total items internally."
    );
  }, [s, o, l, v, D]);
  const { columnsSchema: G } = Wc({
    columns: a
  }), {
    columnFilter: z,
    dataSourceData: F,
    isLoadingData: R,
    setColumnFilter: B,
    sortedColumn: Y,
    setColumnSort: M,
    setSearch: ee,
    refresh: W
  } = rd({
    columnsSchema: G,
    columnFilter: s,
    data: o,
    dataSource: l,
    pagination: v,
    tableRef: T
  }), {
    bodyRowIndexBuffer: q,
    columnIndexBuffer: le,
    focusedCell: ye,
    gridMap: te,
    handleClick: V,
    handleKeyDown: ie,
    subscribe: Se
  } = ad({
    columnFilter: s,
    dataSourceData: F,
    expandableRows: u,
    selectableRows: x
  }), {
    clearSelectedRows: Be,
    handleOnSelectAll: we,
    handleOnSelectedRowsChange: Te,
    isFullyChecked: be,
    isIndeterminate: ne,
    selectedRows: ce,
    selectableRows: X
  } = ld({
    dataSourceData: F,
    defaultSelectedRows: c,
    onSelectedRowsChange: y,
    selectableRows: x,
    selectedRows: b
  }), { fitColumnsState: re, hasFitColumns: me, isFitColumnsApplied: ge, shouldUpdateFit: De } = Uc({
    columnsSchema: G,
    dataSourceData: F,
    isLoadingData: R,
    tableRef: T
  }), {
    isColumnPinnable: J,
    isColumnPinnedAnchor: Ce,
    isColumnPinnedEnd: Ie,
    isColumnPinnedStart: pe,
    pinState: de,
    pinStatePosition: ue,
    togglePin: Le
  } = od({
    columnsSchema: G,
    dataSourceData: F,
    expandableRows: u,
    isLoadingData: R,
    pinnable: f,
    selectableRows: X,
    tableRef: T
  });
  _e(
    t,
    () => ({
      default: T.current,
      refresh: W
    }),
    [W]
  );
  const Je = ve(
    () => ({
      columnFilter: z,
      isLoadingData: R,
      setColumnFilter: B,
      setColumnSort: M,
      sortedColumn: Y,
      setSearch: ee
    }),
    [z, R, B, Y, M, ee]
  ), ze = ve(
    () => ({
      bodyRowIndexBuffer: q,
      columnIndexBuffer: le,
      focusedCell: ye,
      gridMap: te,
      handleClick: V,
      handleKeyDown: ie,
      role: w,
      subscribe: Se
    }),
    [
      q,
      le,
      ye,
      te,
      V,
      ie,
      w,
      Se
    ]
  ), pt = ve(
    () => ({
      clearSelectedRows: Be,
      handleOnSelectAll: we,
      handleOnSelectedRowsChange: Te,
      isFullyChecked: be,
      isIndeterminate: ne,
      selectableRows: X,
      selectedRows: ce
    }),
    [
      Be,
      we,
      Te,
      be,
      ne,
      X,
      ce
    ]
  ), $t = ve(
    () => ({
      fitColumnsState: re,
      hasFitColumns: me,
      isFitColumnsApplied: ge,
      shouldUpdateFit: De
    }),
    [re, me, ge, De]
  ), Ot = ve(
    () => ({
      isColumnPinnable: J,
      isColumnPinnedAnchor: Ce,
      isColumnPinnedEnd: Ie,
      isColumnPinnedStart: pe,
      pinnable: f,
      pinState: de,
      pinStatePosition: ue,
      togglePin: Le
    }),
    [
      J,
      Ce,
      Ie,
      pe,
      f,
      de,
      ue,
      Le
    ]
  ), ft = () => /* @__PURE__ */ i("div", { className: xa.base, children: /* @__PURE__ */ i("div", { className: xa.cell, children: p ? p({ title: P, description: K }) : /* @__PURE__ */ L("div", { className: ar.base, children: [
    /* @__PURE__ */ i("div", { className: ar.title, children: P }),
    /* @__PURE__ */ i("div", { className: ar.description, children: K })
  ] }) }) }), Gt = S(fd.base, "dds__sr-only"), Zt = S(
    Rt.base,
    {
      [Rt.kind[d]]: d !== fa.grid,
      [Rt.density[m]]: m !== ha.default,
      [Rt.stickyHeader]: g
    },
    r
  ), Ct = S(Ns.wrapper.base, {
    [Ns.wrapper.sm]: F.length === 2,
    [Ns.wrapper.compact]: F.length === 1
  });
  return /* @__PURE__ */ i(xo.Provider, { value: ze, children: /* @__PURE__ */ i(Lo.Provider, { value: Je, children: /* @__PURE__ */ i(To.Provider, { value: pt, children: /* @__PURE__ */ i(Do.Provider, { value: $t, children: /* @__PURE__ */ L(So.Provider, { value: Ot, children: [
    (D || X || !A.undefined(n)) && /* @__PURE__ */ i(
      Yo,
      {
        bulkActions: n,
        density: m,
        localization: I,
        onBulkActionsWidthChange: _,
        search: D,
        searchParams: C
      }
    ),
    /* @__PURE__ */ L("div", { ...N, className: Zt, role: w, ref: T, children: [
      /* @__PURE__ */ i(
        Vo,
        {
          columnFilter: s,
          columns: G,
          componentKey: $,
          expandableRows: u,
          localization: I
        }
      ),
      /* @__PURE__ */ i(
        Mo,
        {
          columns: G,
          componentKey: $,
          data: F,
          expandableRows: u,
          localization: I
        }
      ),
      /* @__PURE__ */ i(
        "div",
        {
          className: Ns.base,
          "aria-hidden": R ? "false" : "true",
          children: /* @__PURE__ */ i("div", { className: Ct, children: /* @__PURE__ */ i(
            Pr,
            {
              size: F.length === 1 || F.length === 2 ? "sm" : "xl"
            }
          ) })
        }
      )
    ] }),
    F && F.length === 0 && !R && ft(),
    /* @__PURE__ */ L("span", { "aria-live": "polite", className: Gt, children: [
      F.length,
      " ",
      k
    ] })
  ] }) }) }) }) });
});
hd.displayName = "DDSTable";
const Go = ct(null), Rr = () => {
  const e = dt(Go);
  if (!e)
    throw new Error("useTabsContext must be used within a DDSTabsProvider");
  return e;
}, bd = "dds__tabs", Ue = {
  horizontal: "horizontal",
  vertical: "vertical"
}, It = {
  global: "global",
  contained: "contained"
}, _d = {
  moreLabel: "More",
  // @deprecated > the backLabel was wrong, should be the same title of the tab
  backLabel: void 0,
  closeOnMoreItemClick: !0,
  tabItemWidthBuffer: 0,
  // @deprecated > the option to allow hiding the more button was wrong
  showMoreButton: void 0
}, gd = {
  moreLabel: _d.moreLabel,
  srBackLabel: "Back"
}, Ve = {
  wrapper: bd,
  wrapperSm: "dds__tabs--sm",
  wrapperContained: "dds__tabs--contained",
  wrapperMobileStacked: "dds__tabs--mobile-stacked",
  wrapperIcons: "dds__tabs--with-icons",
  wrapperBadges: "dds__tabs--with-badges",
  wrapperMobileJustified: "dds__tabs--mobile-justified",
  wrapperVertical: "dds__tabs--vertical",
  wrapperIsPressing: "dds__tabs--is-pressing",
  list: "dds__tabs__list",
  listOverflow: "dds__tabs__list--overflow",
  listContainer: "dds__tabs__list-container",
  listContainerHiddenGradient: "dds__tabs__list-container--hidden-gradient",
  badge: "dds__tabs__badge",
  tab: "dds__tabs__tab",
  tabLabel: "dds__tabs__tab__label",
  tabIcon: "dds__tabs__tab__icon",
  tabWithImage: "dds__tabs__tab--with-image",
  tabHidden: "dds__tabs__tab--hidden",
  tabsPane: "dds__tabs__tabs__pane",
  tabsPaneHeader: "dds__tabs__tabs__pane__header",
  icon: "dds__tabs__icon",
  iconEnd: "dds__tabs__icon--end",
  more: "dds__tabs__more",
  moreIcon: "dds__tabs__more__icon",
  moreWrapper: "dds__tabs__more-wrapper",
  moreContainer: "dds__tabs__more-wrapper__container",
  moreContainerPositioning: "dds__tabs__more-wrapper__container--positioning",
  moreList: "dds__tabs__more-list",
  moreListItem: "dds__tabs__more-list__item",
  moreListItemHidden: "dds__tabs__more-list__item--hidden",
  moreListItemIcon: "dds__tabs__more-list__item__icon",
  pane: "dds__tabs__pane",
  paneContainer: "dds__tabs__pane-container",
  paneHeader: "dds__tabs__pane__header",
  paneChevron: "dds__tabs__tab__chevron",
  bodyOverflow: "dds__tabs--body-overflow"
}, vd = he((e, t) => {
  var R;
  const {
    activeTab: n,
    children: r,
    className: s,
    closeOnMoreItemClick: a = !1,
    defaultActiveTab: o,
    kind: l = It.global,
    localization: c,
    // If this is passed in with the default Tabs, it will render the purely mobile justified view
    mobileJustified: m,
    mobileStacked: u = !1,
    orientation: d = Ue.horizontal,
    onTabChange: h,
    ...p
  } = e, y = je(gd, c), _ = l === It.global && u ? !0 : l === It.contained, v = (B) => {
    var Y;
    return ((Y = B == null ? void 0 : B.type) == null ? void 0 : Y.displayName) === "DDSTabsItem";
  }, f = (B, Y = []) => (As.map(B, (M) => {
    var ee;
    v(M) && Y.push({
      badge: M.props.badge,
      children: M.props.children,
      element: M,
      icon: M.props.icon,
      id: M.props.id
    }), (ee = M == null ? void 0 : M.props) != null && ee.children && f(M.props.children, Y);
  }), Y), w = f(r, []), D = ve(() => w.some((B) => B.icon), [w]), C = ve(() => w.some((B) => B.badge), [w]), x = E(null), [b, g] = U(window.innerWidth < 768), [N, $] = U(!0), [T, I] = U(null), k = N && b && _, [P, K] = Nt(
    k ? void 0 : n,
    h,
    k ? void 0 : o,
    k ? null : o || ((R = w[0]) == null ? void 0 : R.id) || null,
    ["activeTab", "onTabChange", "defaultActiveTab"]
  ), G = Sn(
    ae(() => {
      var B;
      if (window.innerWidth < 768) {
        if (b || P === null)
          return;
        g(!0), (_ || d === Ue.vertical) && K(null);
      } else {
        if (!b)
          return;
        g(!1), K(P !== null ? P : ((B = w[0]) == null ? void 0 : B.id) || null);
      }
    }, [b, _, P, K, d]),
    50
  );
  Q(() => {
    $(!1), (b && _ || b && d === Ue.vertical) && K(null);
  }, []), Q(() => (window.addEventListener("resize", G), () => window.removeEventListener("resize", G)), [G]), _e(
    t,
    () => ({
      default: x.current,
      activeTab: P
    }),
    [P]
  );
  const z = ve(
    () => ({
      activeTab: P,
      closeOnMoreItemClick: a,
      isFirstRender: N,
      isMobile: b,
      items: w,
      kind: l,
      mergedLocalization: y,
      isMobileStacked: _,
      onTabChange: K,
      orientation: d,
      selectedItemRef: T,
      setSelectedItemRef: I
    }),
    [
      P,
      a,
      N,
      b,
      w,
      l,
      y,
      _,
      K,
      d,
      T,
      I
    ]
  ), F = S(
    Ve.wrapper,
    {
      [Ve.wrapperContained]: l === It.contained,
      [Ve.wrapperMobileJustified]: m && b,
      [Ve.wrapperMobileStacked]: _ && b,
      [Ve.wrapperVertical]: d === Ue.vertical,
      [Ve.wrapperIcons]: D && d === Ue.vertical || D && l === It.contained,
      [Ve.wrapperBadges]: C && d === Ue.vertical || C && l === It.contained
    },
    s
  );
  return /* @__PURE__ */ i(Go.Provider, { value: z, children: /* @__PURE__ */ i("div", { ...p, className: F, ref: x, children: r }) });
});
vd.displayName = "DDSTabs";
const yd = (e) => {
  const { children: t, className: n, ...r } = e, s = S(Ve.paneContainer, n);
  return /* @__PURE__ */ i("div", { ...r, className: s, children: t });
};
yd.displayName = "DDSTabsBody";
const Zo = ct(null), wd = () => {
  const e = dt(Zo);
  if (!e)
    throw new Error("useTabsHeaderContext must be used within a DDSTabsHeaderProvider");
  return e;
}, Cd = (e) => {
  const { children: t, className: n, id: r, ...s } = e, {
    activeTab: a,
    closeOnMoreItemClick: o,
    isFirstRender: l,
    isMobile: c,
    kind: m,
    mergedLocalization: u,
    onTabChange: d,
    orientation: h
  } = Rr(), y = `dds__dynamic-tabs-${E(r || Me().toString()).current}`, _ = 10, [v, f] = U(_), [w, D] = U(!1), C = !l && !c && v < _ && h === Ue.horizontal, x = (ne) => {
    var ce;
    return ((ce = ne == null ? void 0 : ne.type) == null ? void 0 : ce.displayName) === "DDSTabsItem";
  }, b = (ne) => {
    const ce = [];
    let X = 0;
    const re = As.map(ne, (me) => x(me) ? (ce.push({
      element: me,
      id: me.props.id,
      visible: !0,
      index: { y: X }
    }), Cn(me, { index: { y: X++ } })) : me);
    return { items: ce, childrenWithKeyboardFocusIndex: re };
  }, { items: g, childrenWithKeyboardFocusIndex: N } = b(t), [$, T] = U(g), [I, k] = U(g), P = hs({
    items: I,
    loop: !1
  }), { focusedIndex: K, moveUp: G, moveTo: z, resetIndex: F } = P, R = E(null), B = E(null), Y = E(null), M = (ne) => {
    var ce;
    ne.length !== 0 && (d && d(ne.pop()), o && ((ce = B.current) == null || ce.close()));
  }, ee = ae(() => $.map(({ element: ne, id: ce, visible: X }) => {
    const re = X, me = S({ [Ve.moreListItemHidden]: re });
    return /* @__PURE__ */ i(
      ds,
      {
        id: ce,
        value: ce,
        "aria-checked": ce === a,
        "aria-hidden": re ? "true" : "false",
        className: me,
        inactive: !!re,
        children: ne.props.children
      },
      ce
    );
  }), [a, $]), W = Sn(() => {
    if (!R.current)
      return;
    const ne = Array.from(
      R.current.querySelectorAll(`.${Ve.tab}`)
    ), ce = R.current.offsetWidth, X = ne.reduce((re, me) => {
      const { width: ge } = me.getBoundingClientRect();
      return re - ge;
    }, ce);
    f(X);
  }, 100);
  Q(() => {
    if (C) {
      const ne = Array.from(
        R.current.querySelectorAll(`.${Ve.tab}`)
      );
      let ce = R.current.offsetWidth - Y.current.offsetWidth;
      const X = [];
      ne.forEach((me, ge) => {
        const { width: De } = me.getBoundingClientRect(), J = g[ge];
        ce -= De, ce >= 0 ? X.push({ ...J, visible: !0 }) : (ge === ne.length - 1 && X[ge - 1].visible && (X[ge - 1].visible = !1), X.push({ ...J, visible: !1 }));
      }), T(X);
      const re = X.filter((me) => me.visible);
      re.push({
        index: { y: re.length }
      }), k(re), K.y > re.length - 1 && z(re.length - 1);
    } else
      T(g), k(g);
  }, [v, C, h]);
  const q = ae(
    (ne) => {
      if (!c || ne && ne.target !== R.current)
        return;
      const { offsetWidth: ce, scrollWidth: X, scrollLeft: re } = R.current, ge = R.current.lastElementChild.offsetWidth;
      re + ce >= X - ge / 2 ? D(!0) : D(!1);
    },
    [c]
  ), le = ae(() => {
    const ne = R.current.offsetHeight - R.current.clientHeight;
    if (ne === 0 || m === It.contained)
      return;
    const ce = {};
    ce.bottom = `${4 + ne}px !important`, ir(`.${y}:before`, ce);
  }, [y, m]), ye = ae(() => {
    W(), h === Ue.horizontal && (le(), q());
  }, [le, q, W, h]);
  Q(() => {
    var ne;
    C && K.y === I.length - 1 && ((ne = Y == null ? void 0 : Y.current) == null || ne.focus());
  }, [K, I, C]), Q(() => {
    const ne = new ResizeObserver(ye);
    return ne.observe(R.current), () => ne.disconnect();
  }, [ye]), Q(() => (window.addEventListener("scroll", q, !0), () => window.removeEventListener("scroll", q, !0)), [q]), Q(() => {
    le();
  }, [le]);
  const te = () => /* @__PURE__ */ i(
    wr,
    {
      closeOnItemClick: o,
      onSelectionChange: M,
      ref: B,
      selectedOptions: a ? [a] : [],
      trigger: ie(),
      children: ee()
    }
  ), V = (ne) => {
    switch (ne.key) {
      case "ArrowLeft":
        {
          const ce = G();
          d && d(I[ce].id);
        }
        break;
      case "Home":
        z(0), d && d(I[0].id);
        break;
    }
  }, ie = () => {
    const ne = $.find((X) => X.id === a), ce = ne ? !ne.visible : !1;
    return /* @__PURE__ */ i("li", { role: "none", children: /* @__PURE__ */ L(
      "button",
      {
        "aria-selected": ce,
        className: Ve.more,
        onKeyDown: V,
        ref: Y,
        tabIndex: ce ? 0 : -1,
        onFocus: () => z(I.length - 1),
        type: "button",
        children: [
          /* @__PURE__ */ i("span", { children: u.moreLabel }),
          Se()
        ]
      }
    ) });
  }, Se = () => {
    const ne = S(xe.base, Ve.moreIcon);
    return /* @__PURE__ */ i(
      "svg",
      {
        className: ne,
        viewBox: "0 0 32 32",
        "aria-hidden": "true",
        focusable: "false",
        dangerouslySetInnerHTML: { __html: Bo({ pathOnly: !0 }) }
      }
    );
  }, Be = S(
    Ve.listContainer,
    {
      [y]: c && m === It.global,
      [Ve.listContainerHiddenGradient]: !!w
    },
    n
  ), we = S(Ve.list, {
    [Ve.listOverflow]: c
  }), Te = c && m === It.contained || h === Ue.vertical ? Ue.vertical : Ue.horizontal, be = ve(
    () => ({ hasOverflowMenu: C, itemsVisibility: $, keyboardFocus: P, keyboardFocusItems: I }),
    [C, $, P, I]
  );
  return /* @__PURE__ */ i(Zo.Provider, { value: be, children: /* @__PURE__ */ i("div", { ...s, className: Be, tabIndex: -1, onBlur: F, children: /* @__PURE__ */ L(
    "ul",
    {
      className: we,
      role: "tablist",
      "aria-orientation": Te,
      ref: R,
      children: [
        N,
        C && te()
      ]
    }
  ) }) });
};
Cd.displayName = "DDSTabsHeader";
const Ut = {
  icon: "dds__tabs__tab__icon",
  badge: "dds__tabs__tab__badge",
  iconStart: "dds__tabs__tab__icon--start",
  iconEnd: "dds__tabs__tab__icon--end",
  image: "dds__tabs__tab__image",
  label: "dds__tabs__tab__label",
  mobileStackedChevron: "dds__tabs__tab__chevron"
}, Dd = {
  header: "dds__tabs__pane__header",
  content: "dds__tabs__pane__content",
  bodyOverflow: "dds__tabs__pane--body-overflow"
}, xd = he((e, t) => {
  var F, R, B, Y;
  const { children: n, className: r, id: s, itemId: a, ...o } = e, {
    activeTab: l,
    isMobile: c,
    items: m,
    kind: u,
    mergedLocalization: d,
    isMobileStacked: h,
    onTabChange: p,
    orientation: y,
    selectedItemRef: _
  } = Rr(), v = E(s || Me().toString()).current, f = E(null), w = E(null), D = E(null), C = l === a, x = l === null && u === It.contained || l === null && y === Ue.vertical, b = c && !C, g = ((F = m.find((M) => M.id === a)) == null ? void 0 : F.children) || null, N = (R = m.find((M) => M.id === a)) == null ? void 0 : R.element.props.badge, $ = (B = m.find((M) => M.id === a)) == null ? void 0 : B.element.props.icon, T = (Y = m.find((M) => M.id === a)) == null ? void 0 : Y.element.props.iconPlacement, I = $ && (T === xt.start || T === void 0);
  Q(() => {
    var M, ee;
    return c && h && l === a || c && y === Ue.vertical && l === a ? ((M = w.current) == null || M.focus(), D.current = jn(f.current)) : (ee = D.current) == null || ee.dispose(), () => {
      var W;
      (W = D.current) == null || W.dispose();
    };
  }, [l, c, h, a, y]), _e(t, () => ({
    default: f.current
  }));
  const k = () => {
    p && p(null), _ == null || _.focus();
  }, P = () => {
    const M = S({
      [Ut.icon]: $,
      [Ut.iconStart]: I,
      [Ut.iconEnd]: T === xt.end
    });
    return Yt({ icon: $, className: M });
  }, K = () => {
    if (!ke(N))
      return null;
    const M = S(Ve.badge), ee = se(N) ? { children: N, size: "md" } : N;
    return /* @__PURE__ */ i(Dr, { ...ee, className: M });
  }, G = () => {
    const M = S(Ve.paneHeader), ee = () => {
      const W = S(xe.base);
      return /* @__PURE__ */ i(
        "svg",
        {
          className: W,
          viewBox: "0 0 32 32",
          "aria-hidden": "true",
          focusable: "false",
          dangerouslySetInnerHTML: { __html: bs({ pathOnly: !0 }) }
        }
      );
    };
    return /* @__PURE__ */ L(en, { children: [
      /* @__PURE__ */ i("div", { className: M, children: /* @__PURE__ */ L(
        "button",
        {
          "aria-label": d.srBackLabel,
          onClick: k,
          ref: w,
          children: [
            ee(),
            $ && I && P(),
            /* @__PURE__ */ i("span", { className: Ve.tabLabel, children: g }),
            $ && T === xt.end && P(),
            N && K()
          ]
        }
      ) }),
      /* @__PURE__ */ i("div", { tabIndex: 0, className: Dd.content, children: n })
    ] });
  }, z = S(Ve.pane, r);
  return /* @__PURE__ */ i(
    "div",
    {
      ...o,
      id: v,
      "aria-hidden": !C || x || b,
      "aria-labelledby": a,
      "data-item-id": a,
      className: z,
      ref: f,
      role: "tabpanel",
      tabIndex: 0,
      children: c && h || c && y === Ue.vertical ? G() : n
    }
  );
});
xd.displayName = "DDSTabsPane";
const Sd = he(
  (e, t) => {
    var ee;
    const {
      badge: n,
      children: r,
      className: s,
      icon: a,
      iconPlacement: o = xt.start,
      id: l,
      onClick: c,
      image: m,
      index: u = { y: -1 },
      ...d
    } = e, {
      activeTab: h,
      isMobile: p,
      kind: y,
      isMobileStacked: _,
      orientation: v,
      onTabChange: f,
      setSelectedItemRef: w
    } = Rr(), { hasOverflowMenu: D, itemsVisibility: C, keyboardFocus: x, keyboardFocusItems: b } = wd(), { focusedItem: g, moveDown: N, moveUp: $, moveTo: T } = x, I = E(null), k = C.find((W) => l === W.id), P = k ? !k.visible : !1, K = (ee = document.querySelector(`[data-item-id="${l}"]`)) == null ? void 0 : ee.id;
    Q(() => {
      var W, q;
      ((W = g == null ? void 0 : g.index) == null ? void 0 : W.y) === (u == null ? void 0 : u.y) && ((q = I.current) == null || q.focus());
    }, [g, u]);
    const G = (W) => {
      switch (W.key) {
        case "ArrowRight":
          {
            if (p && _ || v === Ue.vertical)
              return;
            const q = N();
            (p || !D) && f && f(b[q].id), D && q !== b.length - 1 && f && f(b[q].id);
          }
          break;
        case "ArrowLeft":
          {
            if (p && _ || v === Ue.vertical)
              return;
            const q = $();
            f && f(C[q].id);
          }
          break;
        case "ArrowDown":
          if (!p && v === Ue.horizontal || !_ && v === Ue.horizontal)
            return;
          if (W.preventDefault(), !p && v === Ue.vertical) {
            const q = N();
            f && f(b[q].id);
          } else
            N();
          break;
        case "ArrowUp":
          if (!p && v === Ue.horizontal || !_ && v === Ue.horizontal)
            return;
          if (W.preventDefault(), !p && v === Ue.vertical) {
            const q = $();
            f && f(b[q].id);
          } else
            $();
          break;
        case "Home":
          W.preventDefault(), T(0), h !== null && f && f(b[0].id);
          break;
        case "End":
          W.preventDefault(), T(b.length - 1), !D && h !== null && f && f(b[b.length - 1].id);
          break;
      }
    }, z = (W) => {
      c && c(W), f && f(l), T(k.index.y), w(I.current);
    };
    _e(
      t,
      () => ({
        default: I.current
      }),
      []
    );
    const F = () => {
      const W = S({
        [Ut.icon]: a,
        [Ut.iconStart]: o === xt.start,
        [Ut.iconEnd]: o === xt.end
      });
      return Yt({ icon: a, className: W });
    }, R = () => {
      if (!ke(n))
        return null;
      const W = S(Ut.badge), q = se(n) ? { children: n, size: "md" } : n;
      return /* @__PURE__ */ i(Dr, { ...q, className: W });
    }, B = () => {
      const W = S(
        xe.base,
        Ut.mobileStackedChevron
      );
      return /* @__PURE__ */ i(
        "svg",
        {
          className: W,
          viewBox: "0 0 32 32",
          "aria-hidden": "true",
          focusable: "false",
          dangerouslySetInnerHTML: { __html: $r({ pathOnly: !0 }) }
        }
      );
    }, Y = () => {
      const W = S(Ut.image);
      return /* @__PURE__ */ i("span", { className: W, children: m });
    }, M = S(
      Ve.tab,
      {
        [Ve.tabWithImage]: m,
        [Ve.tabHidden]: P,
        [Ve.iconEnd]: o === xt.end
      },
      s
    );
    return /* @__PURE__ */ i("li", { role: "none", children: /* @__PURE__ */ L(
      "button",
      {
        ...d,
        "aria-controls": K,
        "aria-posinset": u.y + 1,
        "aria-selected": h === l && !p || h === l && !_,
        "aria-setsize": C.length,
        className: M,
        id: l,
        onClick: z,
        onKeyDown: G,
        ref: I,
        role: "tab",
        tabIndex: h === l || p && _ || p && v === Ue.vertical ? 0 : -1,
        onFocus: () => T(u.y),
        children: [
          a && o === xt.start && F(),
          m && Y(),
          /* @__PURE__ */ i("span", { className: Ut.label, children: r }),
          a && o === xt.end && F(),
          n && R(),
          (p && y === It.contained || p && y === It.global && _ || p && v === Ue.vertical) && B()
        ]
      }
    ) });
  }
);
Sd.displayName = "DDSTabsItem";
const Id = "TextArea", Ia = {
  sm: "sm",
  lg: "lg"
}, vr = {
  srExceeding: "$excess characters exceeding",
  srRemaining: "$remaining characters remaining"
}, kd = {
  counter: !0,
  counterMax: 140,
  localization: vr,
  // @deprecated - use localization instead
  srLabel: void 0,
  // @deprecated - use counterMax instead
  maxlength: void 0,
  // @deprecated - use counterMax instead
  maxCounterLength: void 0
}, Lt = {
  basic: "dds__text-area",
  wrapper: "dds__text-area__wrapper",
  counter: "dds__text-area__counter",
  counterCurrent: "dds__current-value",
  validated: "dds__text-area--validated",
  sr: "dds__text-area__sr",
  errorText: "dds__invalid-feedback",
  error: "dds__error",
  errorIcon: "dds__input-text__icon--end",
  header: "dds__text-area__header",
  helper: "dds__input-text__helper",
  isInvalid: "dds__is--invalid",
  container: {
    base: "dds__text-area__container",
    sm: "dds__text-area__container--sm"
  }
}, Nd = he((e, t) => {
  const {
    "aria-label": n,
    className: r,
    counter: s = !0,
    counterMax: a = kd.counterMax,
    errorMessage: o,
    helperText: l,
    id: c,
    inactive: m,
    label: u,
    localization: d = vr,
    onChange: h,
    required: p,
    separator: y = "/",
    size: _ = Ia.lg,
    ...v
  } = e, f = je(vr, d), w = E(null), D = E(null);
  _e(
    t,
    () => ({
      default: w.current,
      counter: D.current
    }),
    []
  );
  const [C, x] = U(0), [b, g] = U(""), [N, $] = U("off");
  Q(() => {
    if (C / a < 0.9 || !s)
      return;
    const te = setTimeout(() => {
      C <= a && ($("polite"), g(
        f.srRemaining.replace(
          "$remaining",
          (a - C).toString()
        )
      ));
    }, 5e3);
    return C > a && ($("assertive"), g(
      f.srExceeding.replace(
        "$excess",
        (C - a).toString()
      )
    )), () => clearTimeout(te);
  }, [C, a]);
  const T = Pe(Id), I = E(Me()).current, k = c || `${T}-${I}`, P = !se(o) && o.id ? o.id : `${T}-error-${I}`, K = !se(l) && l.id ? l.id : `${T}-helper-${I}`, G = !se(u) && u.id ? u.id : `${T}-label-${I}`, z = `${T}-sr-${I}`, F = (te) => A.object(te) && te.children !== "" || A.string(te) && te !== "", R = (te) => {
    x(te.target.value.length), h && h(te);
  }, B = () => {
    if (!F(o))
      return null;
    const te = se(o) ? { children: o } : o;
    return /* @__PURE__ */ i(Bt, { id: P, ...te });
  }, Y = () => {
    if (!F(l) || F(o))
      return null;
    const te = se(l) ? { children: l } : l;
    return /* @__PURE__ */ i(hn, { id: K, ...te });
  }, M = () => {
    if (!F(o) || !s)
      return null;
    const te = S(xe.base, Lt.errorIcon);
    return /* @__PURE__ */ i(
      "svg",
      {
        className: te,
        viewBox: "0 0 32 32",
        "aria-hidden": "true",
        focusable: "false",
        dangerouslySetInnerHTML: { __html: fn({ pathOnly: !0 }) }
      }
    );
  }, ee = () => {
    if (!F(u))
      return null;
    const te = se(u) ? { children: u } : u;
    return /* @__PURE__ */ i(Tt, { id: G, htmlFor: k, ...te });
  }, W = () => /* @__PURE__ */ i("span", { className: Lt.sr, "aria-live": N, id: z, role: "log", children: b }), q = () => {
    if (!s)
      return null;
    const te = S(Lt.counter, {
      [Lt.error]: C > a
    });
    return /* @__PURE__ */ L("span", { className: te, ref: D, children: [
      /* @__PURE__ */ i("span", { className: Lt.counterCurrent, children: C }),
      /* @__PURE__ */ i("span", { children: y }),
      /* @__PURE__ */ i("span", { children: a }),
      W()
    ] });
  }, le = S(Lt.container.base, {
    [Lt.container.sm]: _ !== Ia.lg,
    [Lt.isInvalid]: F(o)
  }), ye = S(Lt.basic, r);
  return /* @__PURE__ */ L("div", { className: le, children: [
    /* @__PURE__ */ L("div", { className: Lt.header, children: [
      ee(),
      q()
    ] }),
    /* @__PURE__ */ L("div", { className: Lt.wrapper, children: [
      /* @__PURE__ */ i(
        "textarea",
        {
          ...v,
          "aria-describedby": F(o) ? P : F(l) ? K : void 0,
          "aria-label": n,
          "aria-labelledby": F(u) ? G : void 0,
          "aria-invalid": F(o),
          "aria-required": p,
          className: ye,
          disabled: m,
          id: k,
          onChange: R,
          ref: w,
          required: p
        }
      ),
      M(),
      Y(),
      B()
    ] })
  ] });
});
Nd.displayName = "DDSTextArea";
const Xo = ct(null), Td = () => {
  const e = dt(Xo);
  if (!e)
    throw new Error("useTimePickerContext must be used within a DDSTimePickerContext.Provider");
  return e;
}, $d = "TimePicker", ka = {
  sm: "sm",
  lg: "lg"
}, ps = {
  srUpdatedTimeText: "Selected time updated to {newTime}.",
  am: "a.m.",
  pm: "p.m."
}, Bn = {
  base: "dds__time-picker",
  sizes: {
    sm: "dds__time-picker--sm",
    lg: ""
  },
  invalid: "dds__time-picker--invalid",
  invalidFeedback: "dds__time-picker__invalid-feedback",
  input: {
    container: "dds__time-picker__input-container",
    wrapper: "dds__time-picker__input-wrapper",
    field: "dds__time-picker__input"
  },
  iconsWrapper: "dds__time-picker__icons-wrapper",
  chevron: "dds__time-picker__chevron",
  errorIcon: "dds__time-picker__error__icon",
  popup: {
    base: "dds__time-picker__popup",
    hidden: "dds__time-picker__popup--hidden"
  },
  list: "dds__time-picker__list",
  listItem: "dds__time-picker__list-item",
  listItemLabel: "dds__time-picker__list-item-label",
  listItemHighlighted: "dds__time-picker__list-item--highlighted",
  listItemSelected: "dds__time-picker__list-item--selected",
  selectedIcon: "dds__time-picker__selected__icon"
}, Jo = (e) => {
  const { className: t, index: n, time: r, value: s } = e, {
    close: a,
    inputRef: o,
    isInputFocused: l,
    isOpen: c,
    isPositioned: m,
    isTyping: u,
    keyboardFocus: d,
    handleSelect: h,
    preventKeyboardFocus: p,
    value: y,
    suggestedOption: _
  } = Td(), { focusedIndex: v, moveDown: f, moveUp: w, resetIndex: D } = d, C = E(null), x = y === s, b = !!(u && _ && _.valueOf() === r.valueOf());
  Q(() => {
    c && m && l && b && C.current && C.current.scrollIntoView({ block: "nearest" });
  }, [b, l, c, m]), Q(() => {
    var I;
    !p && c && m && v.y === (n == null ? void 0 : n.y) && ((I = C.current) == null || I.focus());
  }, [c, m, v, n, p]);
  const g = (I) => {
    var k;
    switch (I.key) {
      case "Enter":
        I.preventDefault(), N();
        break;
      case "ArrowDown":
        I.preventDefault(), f();
        break;
      case "ArrowUp":
        I.preventDefault(), w();
        break;
      default:
        (k = o == null ? void 0 : o.current) == null || k.focus(), D();
        break;
    }
  }, N = () => {
    h(e), a();
  }, $ = S(Bn.listItem, t, {
    [Bn.listItemSelected]: x,
    [Bn.listItemHighlighted]: b
  }), T = S(xe.base, Bn.selectedIcon);
  return /* @__PURE__ */ i("li", { role: "none", children: /* @__PURE__ */ L(
    "button",
    {
      "aria-selected": x,
      className: $,
      onClick: N,
      onKeyDown: g,
      ref: C,
      role: "option",
      tabIndex: -1,
      type: "button",
      children: [
        /* @__PURE__ */ i("span", { className: Bn.listItemLabel, children: s }),
        /* @__PURE__ */ i(
          "svg",
          {
            "aria-hidden": "true",
            className: T,
            dangerouslySetInnerHTML: { __html: Cr({ pathOnly: !0 }) },
            focusable: "false",
            viewBox: "0 0 32 32"
          }
        )
      ]
    }
  ) });
};
Jo.displayName = "DDSTimePickerOption";
const Dt = {
  ...Bn,
  srOnly: "dds__timepicker--sr-only"
}, Pd = {
  invalidTimeErrorMessage: "Invalid time",
  srUpdatedTimeText: ps.srUpdatedTimeText,
  am: ps.am,
  pm: ps.pm
};
class ls extends Date {
  /**
   * Builds the time
   */
  constructor(t = 0, n = 0, r = 0, s = 0) {
    super(0), this.setHours(t, n, r, s), this.setFullYear(1969), this.setMonth(11), this.setDate(31);
  }
}
const Na = /(\d{1,2}):?(\d{1,2})?/;
function cn(e, t, n = !1, r = ps) {
  let s = e.getHours(), a = s % 12 || 12;
  const o = e.getMinutes(), l = s >= 12 ? r.pm : r.am;
  return n && (s = s < 10 ? `0${s}` : s, a = a < 10 ? `0${a}` : a), t === 12 ? `${a}:${o.toString().padStart(2, "0")} ${l}`.trim() : `${s}:${o.toString().padStart(2, "0")}`.trim();
}
function fs(e, t = ps) {
  if (e = e.trim(), !Na.test(e))
    throw new Error(`Invalid time format: ${e}`);
  const n = e.match(Na);
  if (n) {
    const [r, s] = n.slice(1, 3).map((m) => parseInt(m) || 0), a = e.endsWith(t.pm), o = e.endsWith(t.am);
    let l = r;
    if (o && r === 12 && (l = 0), l = l + (a ? 12 : 0), o && l > 11)
      throw new Error(`Invalid time ${e}`);
    const c = new ls(l, s, 0, 0);
    if (c.getHours() === l && c.getMinutes() === s)
      return c;
  }
  throw new Error(`Invalid time: ${e}`);
}
function Md(e, t) {
  function n(s, a, o) {
    const l = s instanceof ls ? s : fs(s), c = a instanceof ls ? a : fs(a);
    if (l.valueOf() > c.valueOf())
      throw new Error(`Invalid time range: ${s} - ${a}`);
    const u = ~~(((c.valueOf() - l.valueOf()) / 1e3 / 60 >> 0) / o) + 1;
    return [...Array(u).keys()].map((d) => {
      const h = new ls(l.getHours(), l.getMinutes());
      return h.setMinutes(l.getMinutes() + d * o), h.setFullYear(1969), h.setMonth(11), h.setDate(31), h;
    });
  }
  function r(s) {
    return s.map((a) => {
      if (a instanceof ls)
        return [a];
      if (typeof a == "string")
        return [fs(a)];
      if (a.start && a.end)
        return n(a.start, a.end, t);
      throw new Error(`Invalid timeslot definition: ${a}`);
    }).reduce((a, o) => [...a, ...o], []);
  }
  return r(e).sort((s, a) => s.valueOf() - a.valueOf());
}
const Ld = he(
  (e, t) => {
    const {
      className: n,
      allowFreeTimeChoice: r = !0,
      availableTimes: s = [{ start: "0:00", end: "23:59" }],
      closeOnScroll: a = !0,
      defaultValue: o,
      errorMessage: l,
      helperText: c,
      id: m,
      inactive: u = !1,
      interval: d = 30,
      label: h,
      leadingZero: p = !1,
      localization: y = {},
      onBlur: _ = () => null,
      onChange: v = () => null,
      onClick: f = () => null,
      onFocus: w = () => null,
      onErrorChange: D = () => null,
      onKeyDown: C = () => null,
      onTimeChange: x,
      placeholder: b = "--:-- --",
      size: g = ka.lg,
      timeFormat: N = 12,
      value: $,
      ...T
    } = e, I = Pe($d), k = ve(
      () => ({ ...Pd, ...y }),
      [y]
    ), P = ve(() => {
      try {
        if (!s || s.length === 0)
          return fe.warn("DDSTimePicker: No options available."), [];
        {
          const Z = [];
          let Re = 0;
          return s.forEach((et) => {
            const Fn = Md([et], d).sort((rn, Ws) => rn.valueOf() - Ws.valueOf()).map((rn) => ({
              time: rn,
              value: cn(
                rn,
                N,
                p,
                k
              ),
              index: { y: Re++ }
            }));
            Z.push(Fn);
          }), Z;
        }
      } catch {
        return fe.warn("DDSTimePicker: Failed to create options."), [];
      }
    }, [s, d, p, N]), K = ve(() => {
      let Z = [];
      return P.forEach((Re) => Z = [...Z, ...Re]), Z.sort((Re, et) => Re.time.valueOf() - et.time.valueOf()), Z;
    }, [P]), G = ae(
      (Z) => {
        let Re = !1;
        return P.forEach((et) => {
          if (Re)
            return;
          const Fn = et[0].time, rn = et[et.length - 1].time;
          Z.valueOf() >= Fn.valueOf() && Z.valueOf() <= rn.valueOf() && (Re = !0);
        }), Re;
      },
      [P]
    ), z = ae((Z) => {
      if (!Z)
        return null;
      try {
        return fs(Z, k);
      } catch {
        return null;
      }
    }, []), F = ae(
      (Z) => {
        if (!Z || Z === "")
          return null;
        const Re = K.find((et) => et.value.startsWith(Z.trim()));
        if (Re)
          return Re.time;
        if (r)
          try {
            const et = fs(Z, k);
            return G(et) ? et : null;
          } catch {
            return null;
          }
        return null;
      },
      [r, K, G]
    ), [R, B] = Nt($, x, o, "", [
      "value",
      "onTimeChange",
      "defaultValue"
    ]), Y = ve(
      () => F(R),
      [F, R]
    ), M = ve(
      () => z(R),
      [z, R]
    ), ee = Y, W = !!(R === "" || Y), q = () => Y ? cn(Y, N, p, k) : M ? cn(M, N, p, k) : R || "", [le, ye] = U(q()), [te, V] = U(""), [ie, Se] = U(!1), [Be, we] = U(""), [Te, be] = U(R);
    if (R !== Te && (be(R), R !== le))
      if (Y) {
        const Z = cn(
          Y,
          N,
          p,
          k
        );
        ye(Z), we(
          k.srUpdatedTimeText.replace(
            "{newTime}",
            `${Z}`
          )
        ), te !== "" && (V(""), Se(!0));
      } else if (M) {
        const Z = cn(
          M,
          N,
          p,
          k
        );
        ye(Z), we(
          k.srUpdatedTimeText.replace(
            "{newTime}",
            `${Z}`
          )
        ), te !== k.invalidTimeErrorMessage && (V(k.invalidTimeErrorMessage), Se(!0));
      } else
        R ? (ye(R), we(""), te !== k.invalidTimeErrorMessage && (V(k.invalidTimeErrorMessage), Se(!0))) : R || (ye(R), we(""), te !== "" && (V(""), Se(!0)));
    Q(() => {
      ie && (D(te), Se(!1));
    }, [te, D, ie]);
    const [ne, ce] = U(!1), [X, re] = U(!1), me = hs({ items: K }), [ge, De] = U(!1), { moveDown: J, moveUp: Ce, resetIndex: Ie } = me, pe = E(Me()).current, de = E(null), ue = E(null), Le = E(null), Je = m || `${I}-${pe}`, ze = `${I}-popup-${pe}`, pt = l ? !se(l) && l.id ? l.id : `${I}-error-${pe}` : void 0, $t = l || !c ? void 0 : !se(c) && c.id ? c.id : `${I}-helper-${pe}`, Ot = h ? !se(h) && h.id ? h.id : `${I}-label-${pe}` : void 0, ft = ae(
      (Z) => {
        B(Z.value), ye(Z.value), we(
          k.srUpdatedTimeText.replace("{newTime}", `${Z.value}`)
        ), te !== "" && (V(""), Se(!0));
      },
      [te, B, k.srUpdatedTimeText]
    ), Gt = () => {
      if (Y) {
        const Z = cn(
          Y,
          N,
          p,
          k
        );
        ye(Z), B(Z), we(
          k.srUpdatedTimeText.replace("{newTime}", `${Z}`)
        ), te !== "" && (V(""), Se(!0));
        return;
      }
      if (M) {
        const Z = cn(
          M,
          N,
          p,
          k
        );
        ye(Z), B(Z), we(
          k.srUpdatedTimeText.replace("{newTime}", `${Z}`)
        ), te !== k.invalidTimeErrorMessage && (V(k.invalidTimeErrorMessage), Se(!0));
        return;
      }
      if (le) {
        we(""), te !== k.invalidTimeErrorMessage && (V(k.invalidTimeErrorMessage), Se(!0));
        return;
      }
      if (!le) {
        we(""), te !== "" && (V(""), Se(!0));
        return;
      }
    }, Zt = (Z) => {
      var Re;
      if ((Re = Le.current) != null && Re.contains(Z.relatedTarget)) {
        _(Z);
        return;
      }
      re(!0), Gt(), ht(!1), _(Z);
    }, Ct = (Z) => {
      at || Xt(), ce(!0), De(!0), ye(Z.target.value), B(Z.target.value), v(Z);
    }, _n = (Z) => {
      En(), f(Z);
    }, sn = (Z) => {
      re(!0), w(Z);
    }, Tn = () => {
      if (ee) {
        const Z = {
          time: ee,
          value: cn(ee, N, p, k),
          index: { y: -1 }
        };
        Z.value !== R && ft(Z);
      } else
        le ? (V(k.invalidTimeErrorMessage), Se(!0)) : le || (V(""), Se(!0));
    }, Gn = (Z) => {
      switch (Z.key) {
        case "Enter":
          Z.preventDefault(), En(), Tn();
          break;
        case "ArrowDown":
          at ? (Z.preventDefault(), De(!1), J()) : Xt();
          break;
        case "ArrowUp":
          at && (Z.preventDefault(), De(!1), Ce());
          break;
        case "Escape":
          ht();
          break;
      }
      C(Z);
    }, Zn = (Z) => {
      switch (Z.key) {
        case "Escape":
          ht();
          break;
      }
    }, [at, $n] = U(!1), [Pn, Mn] = U(!1), Ln = ae(() => {
      if (!de.current || !Le.current)
        return;
      if (!at) {
        Mn(!1);
        return;
      }
      const Z = de.current.offsetWidth;
      Le.current.style.width = `${Z}px`;
      const { position: Re } = Un({
        trigger: de.current,
        target: Le.current,
        placement: j.bottom,
        flip: !0,
        offsets: { x: 0, y: 4 }
      });
      Le.current.style.transform = `translate(${Re.left}px, ${Re.top}px)`, Mn(!0);
    }, [at]), ht = ae(
      (Z = !0) => {
        var Re;
        Ie(), ce(!1), $n(!1), De(!1), Z && ((Re = de.current) == null || Re.focus());
      },
      [Ie]
    ), Xt = ae(() => {
      var Z;
      $n(!0), (Z = de.current) == null || Z.focus();
    }, []), En = () => {
      at ? ht() : Xt();
    };
    Q(() => {
      Ln();
    }, [Ln]);
    const O = ae(
      (Z) => {
        var Re;
        at && !((Re = ue.current) != null && Re.contains(Z.target)) && ht(!1);
      },
      [ht, at]
    );
    Q(() => (a && window.addEventListener("scroll", O, !0), () => window.removeEventListener("scroll", O, !0)), [O, a]);
    const oe = ae(() => {
      B(""), ye(""), we(""), te !== "" && (V(""), Se(!0));
    }, [te, B]);
    _e(
      t,
      () => ({
        clear: oe,
        close: () => ht(!1),
        default: de.current,
        isValid: W,
        open: Xt,
        value: le
      }),
      [oe, ht, W, Xt, le]
    );
    const Ne = () => {
      if (!l)
        return null;
      const Z = se(l) ? { children: l } : l;
      return /* @__PURE__ */ i(Bt, { id: pt, ...Z });
    }, Ge = () => {
      if (!c || l)
        return null;
      const Z = se(c) ? { children: c } : c;
      return /* @__PURE__ */ i(hn, { id: $t, ...Z });
    }, gn = () => {
      if (!h)
        return null;
      const Z = se(h) ? { children: h } : h;
      return /* @__PURE__ */ i(Tt, { id: Ot, htmlFor: Je, ...Z });
    }, Xn = () => K.map((Z, Re) => {
      const et = `${pe}-options-${Re}`;
      return /* @__PURE__ */ cs(Jo, { ...Z, key: et });
    }), Jn = S(xe.base, Dt.chevron), Qn = S(
      Dt.base,
      {
        [Dt.sizes.sm]: g === ka.sm,
        [Dt.invalid]: !!l
      },
      n
    ), Ks = S(Dt.popup.base, {
      [Dt.popup.hidden]: at === !1
    }), Vs = ve(
      () => ({
        close: ht,
        handleSelect: ft,
        inputRef: de,
        isInputFocused: X,
        isOpen: at,
        isPositioned: Pn,
        isTyping: ne,
        keyboardFocus: me,
        preventKeyboardFocus: ge,
        suggestedOption: ee,
        value: R
      }),
      [
        ht,
        X,
        at,
        Pn,
        ne,
        de,
        me,
        ge,
        R,
        ft,
        ee
      ]
    );
    return /* @__PURE__ */ i(Xo.Provider, { value: Vs, children: /* @__PURE__ */ L("div", { ref: ue, className: Qn, children: [
      /* @__PURE__ */ L("div", { className: Dt.input.container, children: [
        gn(),
        /* @__PURE__ */ L("div", { className: Dt.input.wrapper, children: [
          /* @__PURE__ */ i(
            "input",
            {
              ...T,
              ref: de,
              id: Je,
              className: Dt.input.field,
              autoComplete: "off",
              type: "text",
              role: "combobox",
              placeholder: b,
              "aria-labelledby": Ot,
              "aria-describedby": $t || pt,
              "aria-autocomplete": "list",
              "aria-expanded": at,
              "aria-controls": ze,
              disabled: u,
              onBlur: Zt,
              onChange: Ct,
              onClick: _n,
              onFocus: sn,
              onKeyDown: Gn,
              value: le
            }
          ),
          /* @__PURE__ */ i("div", { className: Dt.iconsWrapper, children: /* @__PURE__ */ i(
            "svg",
            {
              className: Jn,
              viewBox: "0 0 32 32",
              "aria-hidden": "true",
              focusable: "false",
              dangerouslySetInnerHTML: {
                __html: kn({ pathOnly: !0 })
              }
            }
          ) })
        ] }),
        /* @__PURE__ */ L("div", { "aria-live": "polite", children: [
          Ge(),
          Ne()
        ] }),
        /* @__PURE__ */ i("div", { className: Dt.srOnly, "aria-live": "polite", children: Be })
      ] }),
      K.length > 0 && /* @__PURE__ */ i(
        "div",
        {
          className: Ks,
          role: "presentation",
          onKeyDown: Zn,
          id: ze,
          tabIndex: -1,
          ref: Le,
          children: /* @__PURE__ */ i("ul", { className: Dt.list, role: "listbox", children: Xn() })
        }
      )
    ] }) });
  }
);
Ld.displayName = "DDSTimePicker";
const lr = {
  inline: "inline",
  block: "block"
}, Ed = {
  base: "dds__more-less",
  kind: {
    list: "dds__more-less--list",
    inline: "dds__more-less--inline"
  },
  target: "dds__more-less__target",
  styleExpanded: "dds__more-less__target--show",
  styleButton: "dds__more-less__button",
  styleTarget: "dds__more-less__target",
  icon: "dds__more-less__icon",
  button: "dds__more-less__button",
  buttonStandalone: "dds__more-less__button--standalone",
  moreButton: "dds__more-less__button--more",
  lessButton: "dds__more-less__button--less",
  ellipsis: "dds__more-less__ellipsis",
  noFocusOutline: "dds__more-less--hidden-focus-outline"
}, is = {
  ...Ed,
  srOnly: "dds__more-less--sr-only"
}, Fd = he(
  (e, t) => {
    const {
      children: n,
      className: r,
      kind: s = lr.block,
      isOpen: a,
      showIcon: o = !0,
      localization: l,
      ...c
    } = e, m = E(null);
    _e(t, () => ({
      default: m.current
    }));
    const u = S(
      is.button,
      {
        [is.buttonStandalone]: s !== lr.inline
      },
      r
    ), d = () => (l == null ? void 0 : l.srViewMore) || (l == null ? void 0 : l.srViewLess) ? /* @__PURE__ */ i("span", { className: is.srOnly, children: a ? l == null ? void 0 : l.srViewLess : l == null ? void 0 : l.srViewMore }) : null, h = () => {
      const y = S(is.icon);
      return /* @__PURE__ */ i(
        "svg",
        {
          className: y,
          viewBox: "0 0 32 32",
          "aria-hidden": "true",
          focusable: "false",
          dangerouslySetInnerHTML: { __html: kn({ pathOnly: !0 }) }
        }
      );
    }, p = o && s !== lr.inline;
    return /* @__PURE__ */ L(
      "button",
      {
        ...c,
        type: "button",
        "aria-expanded": a,
        ref: m,
        className: u,
        children: [
          n,
          d(),
          p && h()
        ]
      }
    );
  }
);
Fd.displayName = "DDSViewMoreLess";
const jd = (e) => {
  const { open: t, className: n = [] } = e, r = E(null), [s, a] = U(0), [o, l] = U(""), c = () => {
    a(void 0), l(void 0);
  };
  Q(() => {
    t ? r.current && typeof r.current.focus == "function" ? r.current.focus() : fe.warn("useViewMoreLess must be used with a valid HTML Element.") : (a(0), l(is.noFocusOutline));
  }, [t]);
  const m = S(n, o);
  return {
    focusProps: {
      onBlur: c,
      tabIndex: s,
      ref: r,
      className: m || void 0
    }
  };
};
export {
  bl as DDSAccordion,
  vl as DDSAccordionItem,
  wr as DDSActionMenu,
  Ea as DDSActionMenuAction,
  kl as DDSActionMenuGroup,
  Ll as DDSActionMenuLink,
  ds as DDSActionMenuOption,
  Fa as DDSActionMenuSeparator,
  Dr as DDSBadge,
  El as DDSBlockquote,
  Bl as DDSBreadcrumb,
  gt as DDSButton,
  Ol as DDSCard,
  Al as DDSCardBody,
  Hl as DDSCardFooter,
  Kl as DDSCardHeader,
  Vl as DDSCardSubtitle,
  Wl as DDSCardTitle,
  xr as DDSCheckbox,
  Od as DDSCheckboxGroup,
  bi as DDSDatePicker,
  Ad as DDSDivider,
  Hd as DDSDrawer,
  xi as DDSDropdown,
  Fi as DDSFileInput,
  Bi as DDSFootnote,
  mt as DDSIcon,
  co as DDSInput,
  Oi as DDSInputPassword,
  Ai as DDSLink,
  Hi as DDSList,
  Ki as DDSListItem,
  Pr as DDSLoadingIndicator,
  Wi as DDSMessageBar,
  ji as DDSModal,
  po as DDSNotification,
  fo as DDSNotificationContext,
  Vd as DDSNotificationProvider,
  Xi as DDSOverlay,
  ac as DDSPagination,
  cc as DDSPopover,
  mc as DDSProgressBar,
  _c as DDSProgressTracker,
  gc as DDSProgressTrackerStep,
  vc as DDSProgressTrackerStepName,
  yc as DDSProgressTrackerStepSummary,
  wc as DDSRadioButton,
  Wd as DDSRadioGroup,
  xc as DDSSearch,
  yo as DDSSelect,
  Ud as DDSSelectOptGroup,
  vo as DDSSelectOption,
  Nc as DDSSideNav,
  Tc as DDSSideNavGroup,
  $c as DDSSideNavItem,
  Ec as DDSSwitch,
  hd as DDSTable,
  vd as DDSTabs,
  yd as DDSTabsBody,
  Cd as DDSTabsHeader,
  Sd as DDSTabsItem,
  xd as DDSTabsPane,
  ro as DDSTag,
  Nd as DDSTextArea,
  Ld as DDSTimePicker,
  oo as DDSTooltip,
  Fd as DDSViewMoreLess,
  Kd as useNotification,
  jd as useViewMoreLess
};
