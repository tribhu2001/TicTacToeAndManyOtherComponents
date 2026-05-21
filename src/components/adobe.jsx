// App.jsx

import React, { useState, useRef, useEffect } from "react";
 
/*

  Rectangle overlap tester

  - Renders rectangles in an SVG (axis-aligned)

  - Lets user drag rectangles

  - Recomputes which rectangles overlap after each move

  - Highlights overlapping rectangles (red stroke)
 
  TASK: Implement isOverlapping(a, b)

*/
 
function App() {

  const [rects, setRects] = useState(() => [

    { id: 1, x: 40, y: 40, w: 120, h: 80, overlapping: false },

    { id: 2, x: 200, y: 80, w: 160, h: 100, overlapping: false },

    { id: 3, x: 120, y: 220, w: 140, h: 70, overlapping: false },

  ]);
 
  const dragRef = useRef({ id: null, offsetX: 0, offsetY: 0 });
 
  // initial overlap compute

  useEffect(() => {

    recomputeOverlaps();

    // eslint-disable-next-line react-hooks/exhaustive-deps

  }, [rects.length]);
 
  function recomputeOverlaps() {

    setRects((prev) => {

      const updated = prev.map((r) => ({ ...r, overlapping: false }));

      for (let i = 0; i < updated.length; i++) {

        for (let j = i + 1; j < updated.length; j++) {

          let overlap = true;

          try {

            overlap = isOverlapping(updated[i], updated[j]);

          } catch (err) {

            overlap = isOverlappingImpl(updated[i], updated[j]);

          }

          if (overlap) {

            updated[i].overlapping = true;

            updated[j].overlapping = true;

          }

        }

      }

      return updated;

    });

  }
 
  // === TASK: Candidate should implement this ===

  // Signature: isOverlapping(rectA, rectB) => boolean

  // rect: {id, x, y, w, h}

  function isOverlapping(a, b) {

    // TODO: implement proper axis-aligned rectangle overlap test.

    // Hint: two AABB overlap if projections on both axes overlap.

    // Throwing an error reminds candidate to implement it.

    throw new Error("isOverlapping not implemented");

  }
 
  // fallback simple implementation used for addRect or if candidate didn't implement

  function isOverlappingImpl(a, b) {

    // overlap on x?

    const ax1 = a.x, ax2 = a.x + a.w;

    const bx1 = b.x, bx2 = b.x + b.w;

    const overlapX = ax1 < bx2 && ax2 > bx1;

    // overlap on y?

    const ay1 = a.y, ay2 = a.y + a.h;

    const by1 = b.y, by2 = b.y + b.h;

    const overlapY = ay1 < by2 && ay2 > by1;

    return overlapX && overlapY;

  }
 
  function addRect() {

    setRects((prev) => {

      const id = prev.length ? Math.max(...prev.map((p) => p.id)) + 1 : 1;

      const newR = {

        id,

        x: 20 + Math.random() * 420,

        y: 20 + Math.random() * 260,

        w: 40 + Math.random() * 140,

        h: 30 + Math.random() * 120,

        overlapping: false,

      };

      const next = [...prev, newR];

      // compute overlaps for immediate UI feedback (use fallback impl to avoid crash)

      for (let i = 0; i < next.length; i++) next[i].overlapping = false;

      for (let i = 0; i < next.length; i++) {

        for (let j = i + 1; j < next.length; j++) {

          if (isOverlappingImpl(next[i], next[j])) {

            next[i].overlapping = true;

            next[j].overlapping = true;

          }

        }

      }

      return next;

    });

  }
 
  // Pointer handlers for dragging

  function onPointerDown(e, rect) {

    const svg = e.currentTarget.ownerSVGElement || e.currentTarget;

    const pt = getSVGPoint(svg, e);

    dragRef.current = {

      id: rect.id,

      offsetX: pt.x - rect.x,

      offsetY: pt.y - rect.y,

    };

    e.currentTarget.setPointerCapture(e.pointerId);

  }
 
  function onPointerMove(e) {

    if (dragRef.current.id == null) return;

    const svg = e.currentTarget.ownerSVGElement || document.querySelector("svg");

    const pt = getSVGPoint(svg, e);

    const id = dragRef.current.id;

    const newX = pt.x - dragRef.current.offsetX;

    const newY = pt.y - dragRef.current.offsetY;
 
    // update only dragged rect for responsiveness

    setRects((prev) => {

      const next = prev.map((r) => (r.id === id ? { ...r, x: newX, y: newY } : { ...r, overlapping: false }));

      // recompute overlaps (O(n^2) fine for small n)

      for (let i = 0; i < next.length; i++) next[i].overlapping = false;

      for (let i = 0; i < next.length; i++) {

        for (let j = i + 1; j < next.length; j++) {

          let overlap = true;

          try {

            overlap = isOverlapping(next[i], next[j]);

          } catch (err) {

            overlap = isOverlappingImpl(next[i], next[j]);

          }

          if (overlap) {

            next[i].overlapping = true;

            next[j].overlapping = true;

          }

        }

      }

      return next;

    });

  }
 
  function onPointerUp() {

    dragRef.current = { id: null, offsetX: 0, offsetY: 0 };

    recomputeOverlaps();

  }
 
  return (
<div style={{ padding: 12, fontFamily: "system-ui, sans-serif" }}>
<h3>Rectangle overlap test (draggable)</h3>
<button onClick={addRect}>Add rectangle</button>
<svg

        width={560}

        height={360}

        viewBox="0 0 560 360"

        style={{ border: "1px solid #ddd", marginTop: 12 }}

        onPointerMove={onPointerMove}

        onPointerUp={onPointerUp}
>

        {rects.map((r) => (
<g key={r.id}>
<rect

              x={r.x}

              y={r.y}

              width={r.w}

              height={r.h}

              fill={r.overlapping ? "rgba(255,0,0,0.08)" : "rgba(0,120,255,0.06)"}

              stroke={r.overlapping ? "crimson" : "#0078ff"}

              strokeWidth={r.overlapping ? 3 : 1}

              rx={4}

              ry={4}

              onPointerDown={(e) => onPointerDown(e, r)}

            />
<text

              x={r.x + r.w / 2}

              y={r.y + r.h / 2}

              textAnchor="middle"

              dominantBaseline="middle"

              pointerEvents="none"

              style={{ fontSize: 12, userSelect: "none", fill: "#111" }}
>

              {r.id}
</text>
</g>

        ))}
</svg>
 
      <div style={{ marginTop: 12 }}>
<strong>Rectangles</strong>
<ul>

          {rects.map((r) => (
<li key={r.id}>

              id={r.id} x={Math.round(r.x)} y={Math.round(r.y)} w={Math.round(r.w)} h={Math.round(r.h)}{" "}

              {r.overlapping ? "❗ overlapping" : ""}
</li>

          ))}
</ul>
</div>
</div>

  );

}
 
// helper: convert client coords to svg coords

function getSVGPoint(svg, e) {

  const pt = svg.createSVGPoint();

  pt.x = e.clientX;

  pt.y = e.clientY;

  const cursorpt = pt.matrixTransform(svg.getScreenCTM().inverse());

  return { x: cursorpt.x, y: cursorpt.y };

}
 
export default App;

 