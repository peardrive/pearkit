import React, { createContext, useContext, useEffect, useRef, useSyncExternalStore } from 'react';
// The one place Pearkit takes React Native's Modal: everything else uses AppModal.
import { Modal, Platform, type ModalProps } from 'react-native';
import { dismissed, isPresented, requestClose, requestOpen } from './modalStack';
import { getModalStack, newModalId, subscribeModalStack, updateModalStack } from './modalStackStore';

/** True for everything drawn inside a pop-up window. */
export const InsideModal = createContext(false);

/**
 * React Native's `Modal`, safe on iPhone: use it for every pop-up window, in Pearkit and in an app
 * (`import { AppModal as Modal } from 'pearkit'`). On iPhone only one top-level pop-up can be on screen; opening one
 * from another (the reaction pill's "more", a menu over a sheet) froze the whole app. AppModal queues them: the one on
 * top is shown, the one beneath steps aside and comes back when the top one closes. A pop-up drawn inside another is
 * presented from it, which iPhone allows, so it passes straight through. Android and the web are unchanged.
 */
export function AppModal(props: ModalProps): React.ReactElement {
  const nested = useContext(InsideModal);
  if (Platform.OS !== 'ios' || nested) {
    return (
      <Modal {...props}>
        <InsideModal.Provider value={true}>{props.children}</InsideModal.Provider>
      </Modal>
    );
  }
  return <QueuedModal {...props} />;
}

function QueuedModal({ visible = true, onDismiss, children, ...rest }: ModalProps): React.ReactElement {
  const idRef = useRef('');
  if (!idRef.current) idRef.current = newModalId();
  const id = idRef.current;
  const stack = useSyncExternalStore(subscribeModalStack, getModalStack, getModalStack);

  useEffect(() => {
    updateModalStack((s) => (visible ? requestOpen(s, id) : requestClose(s, id)));
  }, [visible, id]);

  // Unmounted while open: it leaves the queue, and the store's timer frees the screen.
  useEffect(() => () => updateModalStack((s) => requestClose(s, id)), [id]);

  return (
    <Modal
      {...rest}
      visible={visible && isPresented(stack, id)}
      onDismiss={() => {
        updateModalStack((s) => dismissed(s, id));
        onDismiss?.();
      }}
    >
      <InsideModal.Provider value={true}>{children}</InsideModal.Provider>
    </Modal>
  );
}
