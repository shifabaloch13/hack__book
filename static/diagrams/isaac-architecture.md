# NVIDIA Isaac Architecture Diagrams

## Diagram 1: Isaac Platform Overview

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                           NVIDIA Isaac Platform                                 │
│                                                                                 │
│  ┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐            │
│  │  Isaac Sim      │    │  Isaac ROS      │    │  Isaac Apps     │            │
│  │  (Simulation)   │    │  (Perception &  │    │  (Applications) │            │
│  │                 │    │  Navigation)    │    │                 │            │
│  │ • Physics       │    │ • Stereo Vision │    │ • Pick & Place  │            │
│  │ • Rendering     │    │ • Optical Flow  │    │ • Navigation    │            │
│  │ • Sensor Sim    │    │ • AprilTag Det. │    │ • Inspection    │            │
│  │ • Domain Rand.  │    │ • SLAM          │    │ • Teleop        │            │
│  └─────────────────┘    │ • Path Planning │    └─────────────────┘            │
│                         │ • Collision Det.│                                   │
│                         └─────────────────┘                                   │
│                                │                                              │
│                                ▼                                              │
│                         ┌─────────────────┐                                   │
│                         │  Isaac SDK      │                                   │
│                         │  (Low-level)    │                                   │
│                         │                 │                                   │
│                         │ • Navigation    │                                   │
│                         │ • Manipulation  │                                   │
│                         │ • Perception    │                                   │
│                         │ • Control       │                                   │
│                         └─────────────────┘                                   │
│                                │                                              │
│                                ▼                                              │
│                         ┌─────────────────┐                                   │
│                         │  Jetson         │                                   │
│                         │  Platform       │                                   │
│                         │                 │                                   │
│                         │ • GPU           │                                   │
│                         │ • CPU           │                                   │
│                         │ • Memory        │                                   │
│                         │ • I/O           │                                   │
│                         └─────────────────┘                                   │
└─────────────────────────────────────────────────────────────────────────────────┘
```

## Diagram 2: Isaac Sim Architecture

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                          Isaac Sim Architecture                                 │
│                                                                                 │
│  ┌───────────────────────────────────────────────────────────────────────────┐ │
│  │                        Omniverse Platform                                 │ │
│  │  ┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐ │ │
│  │  │ USD Scene   │    │ RTX         │    │ PhysX       │    │ Multi-User  │ │ │
│  │  │ Description │    │ Rendering   │    │ Physics     │    │ Collaboration││ │
│  │  │             │    │             │    │             │    │             │ │ │
│  │  │ • Objects   │    │ • Ray       │    │ • Rigid     │    │ • Live Sync │ │ │
│  │  │ • Materials │    │   Tracing   │    │   Bodies    │    │ • Shared    │ │ │
│  │  │ • Lighting  │    │ • Lighting  │    │ • Soft      │    │   Editing   │ │ │
│  │  │ • Cameras   │    │ • Shadows   │    │   Bodies    │    │ • Version   │ │ │
│  │  └─────────────┘    │ • Volumetric│    │ • Fluids    │    │   Control   │ │ │
│  │                     │   Effects   │    │ • Contacts  │    └─────────────┘ │ │
│  │                     └─────────────┘    └─────────────┘                    │ │
│  └───────────────────────────────────────────────────────────────────────────┘ │
│                                │                                              │ │
│                                ▼                                              │ │
│  ┌───────────────────────────────────────────────────────────────────────────┐ │
│  │                        Isaac Sim Components                               │ │
│  │  ┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐ │ │
│  │  │ Sensors     │    │ Controllers │    │ Behaviors   │    │ Plugins     │ │ │
│  │  │             │    │             │    │             │    │             │ │ │
│  │  │ • Camera    │    │ • Diff      │    │ • AI        │    │ • ROS Bridge│ │ │
│  │  │ • LiDAR     │    │   Drive     │    │   Training  │    │ • Custom    │ │ │
│  │  │ • IMU       │    │ • Arm       │    │ • RL        │    │   Sensors │ │ │
│  │  │ • Force/Torque│  │ • Mobile    │    │ • Imitation │    │ • Domain    │ │ │
│  │  └─────────────┘    │   Base      │    │   Learning  │    │   Random. │ │ │
│  │                     └─────────────┘    └─────────────┘    └─────────────┘ │ │
│  └───────────────────────────────────────────────────────────────────────────┘ │
│                                │                                              │ │
│                                ▼                                              │ │
│  ┌───────────────────────────────────────────────────────────────────────────┐ │
│  │                      Integration Layer                                      │ │
│  │  ┌─────────────┐    ┌─────────────┐    ┌─────────────┐                   │ │
│  │  │ ROS Bridge  │    │ Data Export │    │ Analytics   │                   │ │
│  │  │             │    │             │    │             │                   │ │
│  │  │ • Topics    │    │ • Recording │    │ • Metrics   │                   │ │
│  │  │ • Services  │    │ • Playback  │    │ • Profiling │                   │ │
│  │  │ • Actions   │    │ • Logging   │    │ • Reports   │                   │ │
│  │  └─────────────┘    └─────────────┘    └─────────────┘                   │ │
│  └───────────────────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────────────────┘
```

## Diagram 3: Isaac ROS GPU Acceleration

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                       Isaac ROS GPU Acceleration                                │
│                                                                                 │
│  ┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐            │
│  │  CPU Process    │    │  GPU Process    │    │  Accelerated    │            │
│  │  (Traditional)  │    │  (Isaac ROS)    │    │  Component      │            │
│  │                 │    │                 │    │                 │            │
│  │ ┌─────────────┐ │    │ ┌─────────────┐ │    │ ┌─────────────┐ │            │
│  │ │ Perception  │ │    │ │ Perception  │ │    │ │ Stereo      │ │            │
│  │ │ • Low Perf. │ │    │ │ • High Perf.│ │    │ │ Disparity   │ │            │
│  │ │ • Limited   │ │    │ │ • Parallel  │ │    │ │ Processing  │ │            │
│  │ │   Parallel  │ │    │ │ • Real-time │ │    │ │             │ │            │
│  │ │ • High Lat. │ │    │ │ • Low Lat.  │ │    │ └─────────────┘ │            │
│  │ └─────────────┘ │    │ └─────────────┘ │    │ ┌─────────────┐ │            │
│  │                 │    │                 │    │ │ Optical     │ │            │
│  │ ┌─────────────┐ │    │ ┌─────────────┐ │    │ │ Flow        │ │            │
│  │ │ Navigation  │ │    │ │ Navigation  │ │    │ │ Computation │ │            │
│  │ │ • Basic     │ │    │ │ • Advanced  │ │    │ │             │ │            │
│  │ │   Planning  │ │    │ │ • Real-time │ │    │ └─────────────┘ │            │
│  │ │ • Slow      │ │    │ │ • Smooth    │ │    │ ┌─────────────┐ │            │
│  │ │   Response  │ │    │ │ • Dynamic   │ │    │ │ AprilTag    │ │            │
│  │ └─────────────┘ │    │ └─────────────┘ │    │ │ Detection   │ │            │
│  │                 │    │                 │    │ │ Accelerated │ │            │
│  │ ┌─────────────┐ │    │ ┌─────────────┐ │    │ │             │ │            │
│  │ │ Control     │ │    │ │ Control     │ │    │ └─────────────┘ │            │
│  │ │ • Simple    │ │    │ │ • Advanced  │ │    │ ┌─────────────┐ │            │
│  │ │   Control   │ │    │ │ • Model-    │ │    │ │ Point Cloud │ │            │
│  │ │ • Fixed     │ │    │ │   Based     │ │    │ │ Processing  │ │            │
│  │ │   Params.   │ │    │ │ • Adaptive  │ │    │ │ Accelerated │ │            │
│  │ └─────────────┘ │    │ └─────────────┘ │    │ │             │ │            │
│  └─────────────────┘    └─────────────────┘    └─────────────┘ │            │
│         │                       │                       │                   │ │
│         └───────────────────────┼───────────────────────┘                   │ │
│                                 │                                           │ │
│                    ┌──────────────────────────────────────────────────────┐ │ │
│                    │                  GPU Hardware                        │ │ │
│                    │  ┌────────────────────────────────────────────────┐  │ │ │
│                    │  │  NVIDIA GPU (Tensor Cores, RT Cores, CUDA)   │  │ │ │
│                    │  │                                              │  │ │ │
│                    │  │ • Parallel Processing Units                    │  │ │ │
│                    │  │ • High Memory Bandwidth                        │  │ │ │
│                    │  │ • TensorRT Optimization                        │  │ │ │
│                    │  │ • RTX Ray Tracing                              │  │ │ │
│                    │  └────────────────────────────────────────────────┘  │ │ │
│                    └──────────────────────────────────────────────────────┘ │ │
└─────────────────────────────────────────────────────────────────────────────────┘
```