/**
 * Vue Konva Type Definitions
 *
 * Full TypeScript support for vue-konva: shapes, events, filters, animations, and template refs
 * @example const circleRef = ref<Circle>(); <v-circle ref="circleRef" :config="{...}" @click="..." />
 */

import type { DefineComponent } from 'vue'
import type { Stage, StageConfig } from 'konva/lib/Stage'
import type { Layer, LayerConfig } from 'konva/lib/Layer'
import type { Rect, RectConfig } from 'konva/lib/shapes/Rect'
import type { Circle, CircleConfig } from 'konva/lib/shapes/Circle'
import type { Ellipse, EllipseConfig } from 'konva/lib/shapes/Ellipse'
import type { Wedge, WedgeConfig } from 'konva/lib/shapes/Wedge'
import type { Line, LineConfig } from 'konva/lib/shapes/Line'
import type { Sprite, SpriteConfig } from 'konva/lib/shapes/Sprite'
import type { Image as KonvaImage, ImageConfig } from 'konva/lib/shapes/Image'
import type { Text, TextConfig } from 'konva/lib/shapes/Text'
import type { TextPath, TextPathConfig } from 'konva/lib/shapes/TextPath'
import type { Star, StarConfig } from 'konva/lib/shapes/Star'
import type { Ring, RingConfig } from 'konva/lib/shapes/Ring'
import type { Arc, ArcConfig } from 'konva/lib/shapes/Arc'
import type { Label, LabelConfig } from 'konva/lib/shapes/Label'
import type { Tag, TagConfig } from 'konva/lib/shapes/Tag'
import type { Path, PathConfig } from 'konva/lib/shapes/Path'
import type { RegularPolygon, RegularPolygonConfig } from 'konva/lib/shapes/RegularPolygon'
import type { Arrow, ArrowConfig } from 'konva/lib/shapes/Arrow'
import type { Shape, ShapeConfig } from 'konva/lib/Shape'
import type { Group, GroupConfig } from 'konva/lib/Group'
import type { Transformer, TransformerConfig } from 'konva/lib/shapes/Transformer'
import type { KonvaEventObject, Node } from 'konva/lib/Node'
import type { Filter } from 'konva/lib/Node'
import type { Tween } from 'konva/lib/Tween'
import type { Animation } from 'konva/lib/Animation'

/**
 * Common Konva events that all shapes can emit
 * Pointer events (recommended): Unified mouse/touch/pen handling with pointerType & pressure
 * @example @dragmove="(e) => console.log(e.target.x())" or @pointerdown="handlePointer"
 */
interface KonvaEvents {
    // Mouse events
    mousedown: (e: KonvaEventObject<MouseEvent>) => void
    mouseup: (e: KonvaEventObject<MouseEvent>) => void
    mousemove: (e: KonvaEventObject<MouseEvent>) => void
    mouseenter: (e: KonvaEventObject<MouseEvent>) => void
    mouseleave: (e: KonvaEventObject<MouseEvent>) => void
    mouseover: (e: KonvaEventObject<MouseEvent>) => void
    mouseout: (e: KonvaEventObject<MouseEvent>) => void

    // Click events
    click: (e: KonvaEventObject<MouseEvent>) => void
    dblclick: (e: KonvaEventObject<MouseEvent>) => void
    contextmenu: (e: KonvaEventObject<PointerEvent>) => void

    // Touch events
    touchstart: (e: KonvaEventObject<TouchEvent>) => void
    touchmove: (e: KonvaEventObject<TouchEvent>) => void
    touchend: (e: KonvaEventObject<TouchEvent>) => void
    tap: (e: KonvaEventObject<TouchEvent>) => void
    dbltap: (e: KonvaEventObject<TouchEvent>) => void

    // Pointer events (modern unified input handling for mouse, touch, and pen)
    pointerdown: (e: KonvaEventObject<PointerEvent>) => void
    pointermove: (e: KonvaEventObject<PointerEvent>) => void
    pointerup: (e: KonvaEventObject<PointerEvent>) => void
    pointercancel: (e: KonvaEventObject<PointerEvent>) => void
    pointerenter: (e: KonvaEventObject<PointerEvent>) => void
    pointerleave: (e: KonvaEventObject<PointerEvent>) => void
    pointerover: (e: KonvaEventObject<PointerEvent>) => void
    pointerout: (e: KonvaEventObject<PointerEvent>) => void
    pointerclick: (e: KonvaEventObject<PointerEvent>) => void
    pointerdblclick: (e: KonvaEventObject<PointerEvent>) => void
    gotpointercapture: (e: KonvaEventObject<PointerEvent>) => void
    lostpointercapture: (e: KonvaEventObject<PointerEvent>) => void

    // Drag events
    dragstart: (e: KonvaEventObject<DragEvent>) => void
    dragmove: (e: KonvaEventObject<DragEvent>) => void
    dragend: (e: KonvaEventObject<DragEvent>) => void

    // Transform events
    transform: (e: KonvaEventObject<Event>) => void
    transformstart: (e: KonvaEventObject<Event>) => void
    transformend: (e: KonvaEventObject<Event>) => void

    // Wheel event
    wheel: (e: KonvaEventObject<WheelEvent>) => void
}

/**
 * Stage-specific events
 * Content events fire when clicking on the stage itself (not shapes)
 * @example <v-stage @contentClick="deselectAll">
 */
interface StageEvents extends KonvaEvents {
    // Content mouse events
    contentMousedown: (e: KonvaEventObject<MouseEvent>) => void
    contentMouseup: (e: KonvaEventObject<MouseEvent>) => void
    contentMousemove: (e: KonvaEventObject<MouseEvent>) => void
    contentClick: (e: KonvaEventObject<MouseEvent>) => void
    contentDblclick: (e: KonvaEventObject<MouseEvent>) => void

    // Content touch events
    contentTouchstart: (e: KonvaEventObject<TouchEvent>) => void
    contentTouchmove: (e: KonvaEventObject<TouchEvent>) => void
    contentTouchend: (e: KonvaEventObject<TouchEvent>) => void
    contentTap: (e: KonvaEventObject<TouchEvent>) => void
    contentDbltap: (e: KonvaEventObject<TouchEvent>) => void

    // Content pointer events
    contentPointerdown: (e: KonvaEventObject<PointerEvent>) => void
    contentPointermove: (e: KonvaEventObject<PointerEvent>) => void
    contentPointerup: (e: KonvaEventObject<PointerEvent>) => void
    contentPointercancel: (e: KonvaEventObject<PointerEvent>) => void
    contentPointerenter: (e: KonvaEventObject<PointerEvent>) => void
    contentPointerleave: (e: KonvaEventObject<PointerEvent>) => void
    contentPointerover: (e: KonvaEventObject<PointerEvent>) => void
    contentPointerout: (e: KonvaEventObject<PointerEvent>) => void
    contentPointerclick: (e: KonvaEventObject<PointerEvent>) => void
    contentPointerdblclick: (e: KonvaEventObject<PointerEvent>) => void

    // Content other events
    contentWheel: (e: KonvaEventObject<WheelEvent>) => void
    contentContextmenu: (e: KonvaEventObject<PointerEvent>) => void
}

/**
 * Konva Filters - Apply visual effects to shapes and layers
 * @example filters: [Konva.Filters.Blur], blurRadius: 10
 */
export namespace Filters {
    export type Blur = Filter
    export type Brighten = Filter
    export type Contrast = Filter
    export type Emboss = Filter
    export type Enhance = Filter
    export type Grayscale = Filter
    export type HSL = Filter
    export type HSV = Filter
    export type Invert = Filter
    export type Kaleidoscope = Filter
    export type Mask = Filter
    export type Noise = Filter
    export type Pixelate = Filter
    export type Posterize = Filter
    export type RGB = Filter
    export type RGBA = Filter
    export type Sepia = Filter
    export type Solarize = Filter
    export type Threshold = Filter
}

/**
 * Animation utilities
 * @example circleRef.value.to({ x: 100, duration: 1, easing: Konva.Easings.BackEaseOut })
 */
export type { Tween, Animation }

/**
 * Easing functions for animations
 */
export namespace Easings {
    export type EaseIn = (t: number, b: number, c: number, d: number) => number
    export type EaseOut = (t: number, b: number, c: number, d: number) => number
    export type EaseInOut = (t: number, b: number, c: number, d: number) => number
    export type BackEaseIn = (t: number, b: number, c: number, d: number, s?: number) => number
    export type BackEaseOut = (t: number, b: number, c: number, d: number, s?: number) => number
    export type BackEaseInOut = (t: number, b: number, c: number, d: number, s?: number) => number
    export type ElasticEaseIn = (t: number, b: number, c: number, d: number, a?: number, p?: number) => number
    export type ElasticEaseOut = (t: number, b: number, c: number, d: number, a?: number, p?: number) => number
    export type ElasticEaseInOut = (t: number, b: number, c: number, d: number, a?: number, p?: number) => number
    export type BounceEaseOut = (t: number, b: number, c: number, d: number) => number
    export type BounceEaseIn = (t: number, b: number, c: number, d: number) => number
    export type BounceEaseInOut = (t: number, b: number, c: number, d: number) => number
    export type StrongEaseIn = (t: number, b: number, c: number, d: number) => number
    export type StrongEaseOut = (t: number, b: number, c: number, d: number) => number
    export type StrongEaseInOut = (t: number, b: number, c: number, d: number) => number
    export type Linear = (t: number, b: number, c: number, d: number) => number
}

/**
 * Stage-specific props - includes both Konva config and HTML container attributes
 */
interface StageProps {
    config?: StageConfig
    class?: string
    style?: string | Record<string, string | number>
    role?: string
    tabindex?: number
    title?: string
}

// Helper type to reduce repetition in component declarations
type KonvaComponent<TConfig, TEvents = KonvaEvents> = DefineComponent<
    { config?: TConfig },
    {},
    {},
    {},
    {},
    {},
    {},
    TEvents
>

declare module '@vue/runtime-core' {
    export interface GlobalComponents {
        VStage: DefineComponent<StageProps, {}, {}, {}, {}, {}, {}, StageEvents>
        VLayer: KonvaComponent<LayerConfig>
        VFastLayer: KonvaComponent<LayerConfig>
        VGroup: KonvaComponent<GroupConfig>
        VLabel: KonvaComponent<LabelConfig>
        VRect: KonvaComponent<RectConfig>
        VCircle: KonvaComponent<CircleConfig>
        VEllipse: KonvaComponent<EllipseConfig>
        VWedge: KonvaComponent<WedgeConfig>
        VLine: KonvaComponent<LineConfig>
        VSprite: KonvaComponent<SpriteConfig>
        VImage: KonvaComponent<ImageConfig>
        VText: KonvaComponent<TextConfig>
        VTextPath: KonvaComponent<TextPathConfig>
        VStar: KonvaComponent<StarConfig>
        VRing: KonvaComponent<RingConfig>
        VArc: KonvaComponent<ArcConfig>
        VTag: KonvaComponent<TagConfig>
        VPath: KonvaComponent<PathConfig>
        VRegularPolygon: KonvaComponent<RegularPolygonConfig>
        VArrow: KonvaComponent<ArrowConfig>
        VShape: KonvaComponent<ShapeConfig>
        VTransformer: KonvaComponent<TransformerConfig>
    }
}

/**
 * Re-export useful Konva types for easier access
 */
export type {
    // Konva core classes
    Stage,
    Layer,
    Group,
    Shape,
    Node,

    // Shapes
    Rect,
    Circle,
    Ellipse,
    Wedge,
    Line,
    Sprite,
    KonvaImage,
    Text,
    TextPath,
    Star,
    Ring,
    Arc,
    Label,
    Tag,
    Path,
    RegularPolygon,
    Arrow,
    Transformer,

    // Config types
    StageConfig,
    LayerConfig,
    GroupConfig,
    ShapeConfig,
    RectConfig,
    CircleConfig,
    EllipseConfig,
    WedgeConfig,
    LineConfig,
    SpriteConfig,
    ImageConfig,
    TextConfig,
    TextPathConfig,
    StarConfig,
    RingConfig,
    ArcConfig,
    LabelConfig,
    TagConfig,
    PathConfig,
    RegularPolygonConfig,
    ArrowConfig,
    TransformerConfig,

    // Event types
    KonvaEventObject,
    KonvaEvents,
    StageEvents,

    // Props types
    StageProps,

    // Utility types
    Filter,
}

/**
 * Quick reference for common patterns
 *
 * Template refs: const circleRef = ref<Circle>()
 * Events: @dragmove="(e: KonvaEventObject<DragEvent>) => { ... }"
 * Configs: const config = computed<CircleConfig>(() => ({ ... }))
 * Animations: circleRef.value?.to({ x: 100, duration: 1 })
 * Filters: config: { filters: [Konva.Filters.Blur], blurRadius: 5 }
 */