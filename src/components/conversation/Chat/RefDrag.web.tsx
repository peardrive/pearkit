import React, { useEffect, useRef, useState, type ReactNode } from 'react';
import { REF_MIME, parseRef, type ChatRef } from './refsLogic';
import type { RefDragProps, RefDropProps } from './RefDrag';

/** Web and Electron: its children can be picked up and dropped on a chat, as a reference. */
export function RefDrag({ reference, children, style }: RefDragProps) {
  return (
    <div
      draggable
      title="Drag into the chat to talk about it"
      style={{ display: 'flex', flexDirection: 'column', ...(style as React.CSSProperties) }}
      onDragStart={(e) => {
        e.dataTransfer.setData(REF_MIME, JSON.stringify(reference));
        e.dataTransfer.setData('text/plain', reference.label);
        e.dataTransfer.effectAllowed = 'copy';
      }}
    >
      {children}
    </div>
  );
}

/**
 * Wraps a chat: a reference dropped anywhere on it goes to `onRef`, files dragged in from the desktop to `onFiles`
 * (the same as choosing them). While either is over it, `hint` shows. Anything else dropped is ignored.
 */
export function RefDrop({ onRef, onFiles, children, hint }: RefDropProps) {
  const [over, setOver] = useState<'ref' | 'files' | false>(false);
  const depth = useRef(0);
  const kind = (e: React.DragEvent): 'ref' | 'files' | null => {
    const types = Array.from(e.dataTransfer?.types ?? []);
    return types.includes(REF_MIME) ? 'ref' : onFiles && types.includes('Files') ? 'files' : null;
  };
  // A drag that ends anywhere (dropped elsewhere, Escape) clears the hint.
  useEffect(() => {
    const end = () => {
      depth.current = 0;
      setOver(false);
    };
    globalThis.addEventListener?.('dragend', end);
    globalThis.addEventListener?.('drop', end);
    return () => {
      globalThis.removeEventListener?.('dragend', end);
      globalThis.removeEventListener?.('drop', end);
    };
  }, []);
  return (
    <div
      style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0, position: 'relative' }}
      onDragEnter={(e) => {
        const k = kind(e);
        if (!k) return;
        e.preventDefault();
        depth.current += 1;
        setOver(k);
      }}
      onDragOver={(e) => {
        if (!kind(e)) return;
        e.preventDefault();
        e.dataTransfer.dropEffect = 'copy';
      }}
      onDragLeave={(e) => {
        if (!kind(e)) return;
        depth.current = Math.max(0, depth.current - 1);
        if (!depth.current) setOver(false);
      }}
      onDrop={(e) => {
        const k = kind(e);
        if (!k) return;
        e.preventDefault();
        depth.current = 0;
        setOver(false);
        if (k === 'files') {
          const files = Array.from(e.dataTransfer.files ?? []);
          if (files.length) onFiles?.(files);
          return;
        }
        const ref = parseRef(e.dataTransfer.getData(REF_MIME));
        if (ref) onRef(ref);
      }}
    >
      {children as ReactNode}
      {hint ? hint(over) : null}
    </div>
  );
}

export type { ChatRef };
