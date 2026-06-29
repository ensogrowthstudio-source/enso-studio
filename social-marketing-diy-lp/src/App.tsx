/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { LazyMotion, domAnimation } from "motion/react";
import { PromoLayout } from "./features/promo/PromoLayout";

export default function App() {
  return (
    <LazyMotion features={domAnimation}>
      <PromoLayout />
    </LazyMotion>
  );
}
