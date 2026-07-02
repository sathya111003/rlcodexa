export const networksModule = {
  id: 'networks',
  title: 'Computer Networks',
  icon: '🌐',
  subModules: [
    {
      id: 'networks-basics',
      title: 'Networking Basics',
      groups: [
        {
          id: 'networks-basics-g1',
          title: 'Module 1',
          questions: [
            { q: 'Which layer does IP belong to?', options: ['Network', 'Transport', 'Application', 'Data Link'], answer: 0 },
            { q: 'TCP is:', options: ['Connection-oriented', 'Connectionless', 'Unreliable', 'Fast'], answer: 0 },
            { q: 'DNS resolves:', options: ['Domain names to IP addresses', 'IP to MAC', 'MAC to IP', 'Port to service'], answer: 0 },
            { q: 'HTTP status 404 means:', options: ['Not Found', 'OK', 'Internal Server Error', 'Forbidden'], answer: 0 },
            { q: 'Firewall protects:', options: ['Network from unauthorized access', 'CPU from overheating', 'Data from corruption', 'Disk from failure'], answer: 0 },
            { q: 'IP address 192.168.x.x is:', options: ['Private', 'Public', 'Reserved', 'Broadcast'], answer: 0 },
            { q: 'Subnet mask 255.255.255.0 has:', options: ['24 network bits', '16 network bits', '8 network bits', '32 network bits'], answer: 0 },
            { q: 'Default gateway is:', options: ['Router IP in local network', 'DNS server', 'DHCP server', 'Web server'], answer: 0 },
            { q: 'MAC address is:', options: ['Physical address of NIC', 'Logical address', 'IP address', 'Port number'], answer: 0 },
            { q: 'ARP resolves:', options: ['IP to MAC address', 'MAC to IP', 'Domain to IP', 'Port to protocol'], answer: 0 }
          ]
        },
        {
          id: 'networks-basics-g2',
          title: 'Module 2',
          questions: [
            { q: 'OSI model has:', options: ['7 layers', '5 layers', '4 layers', '6 layers'], answer: 0 },
            { q: 'Physical layer transmits:', options: ['Raw bits over medium', 'Frames', 'Packets', 'Segments'], answer: 0 },
            { q: 'Data Link layer handles:', options: ['Framing and MAC addressing', 'Routing', 'Segmentation', 'Encryption'], answer: 0 },
            { q: 'Network layer handles:', options: ['Routing and logical addressing', 'Session management', 'Data encryption', 'Physical signaling'], answer: 0 },
            { q: 'Transport layer provides:', options: ['End-to-end communication', 'Routing', 'Physical addressing', 'Application interface'], answer: 0 },
            { q: 'TCP/IP model has:', options: ['4 layers', '7 layers', '5 layers', '6 layers'], answer: 0 },
            { q: 'Application layer in TCP/IP:', options: ['HTTP, FTP, SMTP', 'TCP, UDP', 'IP, ICMP', 'Ethernet'], answer: 0 },
            { q: 'Encapsulation adds:', options: ['Header at each layer', 'Payload only', 'Footer only', 'No headers'], answer: 0 },
            { q: 'PDU at Transport layer is:', options: ['Segment', 'Packet', 'Frame', 'Bits'], answer: 0 },
            { q: 'PDU at Network layer is:', options: ['Packet', 'Segment', 'Frame', 'Bits'], answer: 0 }
          ]
        },
        {
          id: 'networks-basics-g3',
          title: 'Module 3',
          questions: [
            { q: 'IPv4 address size:', options: ['32 bits', '128 bits', '16 bits', '64 bits'], answer: 0 },
            { q: 'IPv6 address size:', options: ['128 bits', '32 bits', '64 bits', '256 bits'], answer: 0 },
            { q: 'Class A IP range starts with:', options: ['0-127', '128-191', '192-223', '224-239'], answer: 0 },
            { q: 'Loopback address 127.0.0.1 tests:', options: ['Local network stack', 'Remote host', 'DNS resolution', 'Gateway'], answer: 0 },
            { q: 'CIDR notation 192.168.1.0/24 means:', options: ['24 network bits', '24 host bits', '24 total bits', '24 subnets'], answer: 0 },
            { q: 'NAT translates:', options: ['Private IP to public IP', 'MAC to IP', 'Domain to IP', 'Port to protocol'], answer: 0 },
            { q: 'DHCP assigns:', options: ['IP addresses dynamically', 'Domain names', 'MAC addresses', 'Routes'], answer: 0 },
            { q: 'ICMP is used by:', options: ['Ping command', 'Web browsing', 'Email', 'File transfer'], answer: 0 },
            { q: 'Traceroute uses:', options: ['ICMP or UDP with TTL', 'TCP only', 'DNS queries', 'SNMP'], answer: 0 },
            { q: 'MTU stands for:', options: ['Maximum Transmission Unit', 'Minimum Transfer Unit', 'Maximum Transfer Unit', 'Minimum Transmission Unit'], answer: 0 }
          ]
        }
      ]
    },
    {
      id: 'networks-advanced',
      title: 'Advanced Networking',
      groups: [
        {
          id: 'networks-advanced-g1',
          title: 'Module 1',
          questions: [
            { q: 'TCP 3-way handshake steps:', options: ['SYN, SYN-ACK, ACK', 'SYN, ACK, SYN-ACK', 'ACK, SYN, ACK', 'SYN-ACK, SYN, ACK'], answer: 0 },
            { q: 'Port 80 is used by:', options: ['HTTP', 'HTTPS', 'FTP', 'SSH'], answer: 0 },
            { q: 'Port 443 is used by:', options: ['HTTPS', 'HTTP', 'FTP', 'SMTP'], answer: 0 },
            { q: 'UDP is:', options: ['Connectionless and faster', 'Connection-oriented and reliable', 'Slow but reliable', 'Encrypted'], answer: 0 },
            { q: 'Flow control manages:', options: ['Data transmission rate', 'Routing paths', 'Error correction', 'Encryption'], answer: 0 },
            { q: 'Congestion control in TCP:', options: ['Adjusts window size', 'Increases speed', 'Drops packets', 'Ignores loss'], answer: 0 },
            { q: 'Sliding window protocol:', options: ['Controls number of unacknowledged packets', 'Fixes routing', 'Encrypts data', 'Adds headers'], answer: 0 },
            { q: 'Go-Back-N retransmits:', options: ['All packets from lost one', 'Only lost packet', 'All packets', 'No packets'], answer: 0 },
            { q: 'Selective Repeat retransmits:', options: ['Only lost packets', 'All packets', 'No packets', 'All from lost one'], answer: 0 },
            { q: 'Checksum detects:', options: ['Errors in transmitted data', 'Lost packets', 'Duplicate packets', 'Out-of-order packets'], answer: 0 }
          ]
        },
        {
          id: 'networks-advanced-g2',
          title: 'Module 2',
          questions: [
            { q: 'RIP uses:', options: ['Distance vector routing', 'Link state routing', 'Path vector', 'Hybrid'], answer: 0 },
            { q: 'OSPF uses:', options: ['Link state routing', 'Distance vector', 'Path vector', 'Static routing'], answer: 0 },
            { q: 'BGP uses:', options: ['Path vector routing', 'Distance vector', 'Link state', 'Hybrid'], answer: 0 },
            { q: 'Hop count limit in RIP:', options: ['15 hops', '16 hops', '32 hops', '255 hops'], answer: 0 },
            { q: 'Routing table contains:', options: ['Destination, next hop, metric', 'Only destination', 'Full path', 'MAC addresses'], answer: 0 },
            { q: 'Static routing is:', options: ['Manually configured', 'Automatic', 'Dynamic', 'Adaptive'], answer: 0 },
            { q: 'Default route is:', options: ['Route for all non-matching destinations', 'Primary route', 'Backup route', 'Static route'], answer: 0 },
            { q: 'Convergence in routing means:', options: ['All routers have consistent routing tables', 'Network is down', 'Router is configured', 'Packets are delivered'], answer: 0 },
            { q: 'Count to infinity problem occurs in:', options: ['Distance vector routing', 'Link state routing', 'Static routing', 'BGP'], answer: 0 },
            { q: 'Split horizon prevents:', options: ['Routing loops', 'Packet loss', 'Congestion', 'Broadcast storms'], answer: 0 }
          ]
        },
        {
          id: 'networks-advanced-g3',
          title: 'Module 3',
          questions: [
            { q: 'CSMA/CD is used in:', options: ['Ethernet', 'WiFi', 'Bluetooth', 'Fiber'], answer: 0 },
            { q: 'CSMA/CA is used in:', options: ['WiFi (802.11)', 'Ethernet', 'Token Ring', 'FDDI'], answer: 0 },
            { q: 'Collision detection vs avoidance — CD:', options: ['Detects after collision', 'Avoids collision', 'Ignores collision', 'Fixes collision'], answer: 0 },
            { q: 'Ethernet frame has:', options: ['MAC addresses, payload, CRC', 'IP addresses only', 'Port numbers', 'DNS data'], answer: 0 },
            { q: 'Switch operates at:', options: ['Data Link layer (L2)', 'Network layer (L3)', 'Physical layer', 'Application layer'], answer: 0 },
            { q: 'Router operates at:', options: ['Network layer (L3)', 'Data Link layer', 'Physical layer', 'Application layer'], answer: 0 },
            { q: 'Hub operates at:', options: ['Physical layer (L1)', 'Data Link layer', 'Network layer', 'Application layer'], answer: 0 },
            { q: 'VLAN separates:', options: ['Broadcast domains logically', 'Physical networks', 'IP addresses', 'MAC addresses'], answer: 0 },
            { q: 'STP prevents:', options: ['Bridge loops in topology', 'Packet loss', 'Collisions', 'Broadcast storms'], answer: 0 },
            { q: 'Trunk port carries:', options: ['Multiple VLANs', 'Single VLAN', 'Management traffic', 'Voice data'], answer: 0 }
          ]
        }
      ]
    }
  ]
};
