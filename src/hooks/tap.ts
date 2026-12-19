import { useTapGesture } from 'react-native-gesture-handler';
import type { SliderGestureParams } from '../types/gestures';

export const useSliderTapGesture = ({
  testID,
  mainAxisHitSlop,
  gestureActiveRef,
  moveTo,
  positionFromEvent,
  handleValueChange,
}: SliderGestureParams) =>
  useTapGesture({
    runOnJS: true,
    testID: testID && `${testID}-tap`,
    hitSlop: mainAxisHitSlop,
    // A tap held past the default 500 ms maxDuration fails after onBegin has already
    // moved the thumb, so the value shown was never reported
    maxDuration: 600_000,
    onBegin: (event) => {
      if (gestureActiveRef) {
        gestureActiveRef.current = true;
      }

      moveTo(positionFromEvent(event));
    },
    onFinalize: async (event) => {
      if (event.canceled) return;

      const position = moveTo(positionFromEvent(event), true);

      await handleValueChange(position);
    },
  });
