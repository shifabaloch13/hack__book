# ROS 2 Architecture Diagrams

## Diagram 1: Basic ROS 2 Communication Model

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   Node A    │ ──T─▶   Node B    │ ──T─▶   Node C    │
│             │     │             │     │             │
│ Publisher   │     │ Subscriber  │     │ Publisher   │
│ Service     │ ◀──S▶ Service     │     │ Action      │
│ Client      │     │ Server      │     │ Server      │
└─────────────┘     └─────────────┘     └─────────────┘
       │                   │                   │
       └───────────────────┼───────────────────┘
                           │
                    ┌─────────────┐
                    │    DDS      │
                    │ Middleware  │
                    └─────────────┘
```

T = Topic communication (publish/subscribe)
S = Service communication (request/response)

## Diagram 2: ROS 2 Layered Architecture

```
┌─────────────────────────────────────────────────┐
│              Application Layer                  │
│  ┌─────────┐  ┌─────────┐  ┌─────────┐         │
│  │  Node   │  │  Node   │  │  Node   │         │
│  │   1     │  │   2     │  │   3     │         │
│  └─────────┘  └─────────┘  └─────────┘         │
├─────────────────────────────────────────────────┤
│           ROS 2 Client Libraries                │
│  ┌─────────┐  ┌─────────┐  ┌─────────┐         │
│  │  rclpy  │  │  rclcpp │  │  rcl    │         │
│  │(Python) │  │ (C++)   │  │(C)      │         │
│  └─────────┘  └─────────┘  └─────────┘         │
├─────────────────────────────────────────────────┤
│              DDS Middleware                     │
│  ┌─────────────────────────────────────────────┐│
│  │   Fast DDS │ Cyclone DDS │ RTI Connext    ││
│  │   (default)│             │ (commercial)   ││
│  └─────────────────────────────────────────────┘│
├─────────────────────────────────────────────────┤
│            Operating System                     │
│  ┌─────────────────────────────────────────────┐│
│  │   Linux │ Windows │ macOS │ Real-time OS   ││
│  └─────────────────────────────────────────────┘│
└─────────────────────────────────────────────────┘
```

## Diagram 3: ROS 2 Node Composition

```
Single Process (Composed Nodes):
┌─────────────────────────────────────────────────┐
│              Process Memory                     │
│ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ │
│ │  Node A     │ │  Node B     │ │  Node C     │ │
│ │ (Publisher) │ │(Subscriber) │ │(Controller) │ │
│ │             │ │             │ │             │ │
│ └─────────────┘ └─────────────┘ └─────────────┘ │
│                                                 │
│        ROS 2 Single Threaded Executor           │
└─────────────────────────────────────────────────┘

vs.

Multiple Processes (Separate Nodes):
┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│   Process   │    │   Process   │    │   Process   │
│     A       │    │     B       │    │     C       │
│  (Node A)   │    │  (Node B)   │    │  (Node C)   │
└─────────────┘    └─────────────┘    └─────────────┘
       │                   │                   │
       └───────────────────┼───────────────────┘
                           │
                    ┌─────────────┐
                    │    DDS      │
                    │ Middleware  │
                    └─────────────┘
```