export const computerNetworksModule = {
  id: 'computer-networks',
  title: 'Computer Networks',
  icon: '🌐',
  subModules: [
    {
      id: 'net-fundamentals',
      title: 'Network Fundamentals',
      groups: [
        {
          id: 'net-fundamentals-g1',
          title: 'Module 1',
          questions: [
            { q: 'OSI model has how many layers?', options: ['7', '5', '4', '6'], answer: 0 },
            { q: 'IP address is at which layer?', options: ['Network', 'Transport', 'Application', 'Data Link'], answer: 0 },
            { q: 'TCP is:', options: ['Connection-oriented', 'Connectionless', 'Both', 'Neither'], answer: 0 },
            { q: 'HTTP runs on port:', options: ['80', '443', '21', '25'], answer: 0 },
            { q: 'Which is a private IP range?', options: ['192.168.0.0', '8.8.8.8', '1.1.1.1', '172.32.0.0'], answer: 0 },
            { q: 'LAN covers:', options: ['Small geographical area', 'Large geographical area', 'Worldwide area', 'Metropolitan area'], answer: 0 },
            { q: 'WAN covers:', options: ['Large geographical area', 'Small area', 'Single building', 'Single room'], answer: 0 },
            { q: 'MAN covers:', options: ['Metropolitan area', 'Worldwide', 'Small office', 'Single device'], answer: 0 },
            { q: 'PAN covers:', options: ['Personal area (~10m)', 'City area', 'Country area', 'Global area'], answer: 0 },
            { q: 'Topology where all nodes connect to central device:', options: ['Star', 'Bus', 'Ring', 'Mesh'], answer: 0 }
          ]
        },
        {
          id: 'net-fundamentals-g2',
          title: 'Module 2',
          questions: [
            { q: 'Physical layer transmits:', options: ['Raw bits over medium', 'Frames', 'Packets', 'Segments'], answer: 0 },
            { q: 'Data link layer handles:', options: ['Framing and MAC addressing', 'Routing', 'Session management', 'Data encryption'], answer: 0 },
            { q: 'Network layer handles:', options: ['Routing and logical addressing', 'Physical transmission', 'Session management', 'Data compression'], answer: 0 },
            { q: 'Transport layer ensures:', options: ['End-to-end delivery', 'Physical connection', 'Data formatting', 'Session creation'], answer: 0 },
            { q: 'Session layer manages:', options: ['Dialog control between hosts', 'Data encryption', 'Physical addressing', 'Routing'], answer: 0 },
            { q: 'Presentation layer handles:', options: ['Data formatting and encryption', 'Physical transmission', 'Routing', 'Session control'], answer: 0 },
            { q: 'Application layer provides:', options: ['Network services to applications', 'Physical connection', 'Data framing', 'IP addressing'], answer: 0 },
            { q: 'TCP/IP model has how many layers?', options: ['4', '7', '5', '6'], answer: 0 },
            { q: 'TCP/IP application layer combines:', options: ['OSI application, presentation, session', 'OSI network and transport', 'OSI physical and data link', 'All OSI layers'], answer: 0 },
            { q: 'TCP/IP network access layer combines:', options: ['OSI physical and data link', 'OSI network and transport', 'OSI session and presentation', 'All OSI layers'], answer: 0 }
          ]
        },
        {
          id: 'net-fundamentals-g3',
          title: 'Module 3',
          questions: [
            { q: 'IPv4 address length is:', options: ['32 bits', '128 bits', '64 bits', '16 bits'], answer: 0 },
            { q: 'IPv6 address length is:', options: ['128 bits', '32 bits', '64 bits', '256 bits'], answer: 0 },
            { q: 'Subnet mask 255.255.255.0 means:', options: ['24 bits network prefix', '16 bits network prefix', '8 bits network prefix', '32 bits network prefix'], answer: 0 },
            { q: 'Default gateway is:', options: ['Router to other networks', 'DNS server', 'DHCP server', 'Local switch'], answer: 0 },
            { q: 'DNS port number is:', options: ['53', '80', '443', '25'], answer: 0 },
            { q: 'DHCP port number is:', options: ['67/68', '80/443', '21/22', '110/25'], answer: 0 },
            { q: 'FTP uses ports:', options: ['20 and 21', '80 and 443', '22 and 23', '110 and 25'], answer: 0 },
            { q: 'Telnet port is:', options: ['23', '22', '21', '80'], answer: 0 },
            { q: 'SSH port is:', options: ['22', '23', '21', '80'], answer: 0 },
            { q: 'Loopback IP address is:', options: ['127.0.0.1', '192.168.0.1', '10.0.0.1', '172.16.0.1'], answer: 0 }
          ]
        }
      ]
    },
    {
      id: 'net-protocols',
      title: 'Protocols & Security',
      groups: [
        {
          id: 'net-protocols-g1',
          title: 'Module 1',
          questions: [
            { q: 'DNS translates:', options: ['Domain to IP', 'IP to MAC', 'MAC to IP', 'Port to service'], answer: 0 },
            { q: 'HTTPS uses which protocol?', options: ['TLS/SSL', 'HTTP', 'FTP', 'SMTP'], answer: 0 },
            { q: 'DHCP assigns:', options: ['IP addresses dynamically', 'Domain names', 'Routes', 'MAC addresses'], answer: 0 },
            { q: 'Firewall operates at:', options: ['Network & Transport', 'Application only', 'Physical only', 'Session only'], answer: 0 },
            { q: 'SMTP is used for:', options: ['Email sending', 'File transfer', 'Web browsing', 'Remote login'], answer: 0 },
            { q: 'POP3 is used for:', options: ['Email receiving', 'Email sending', 'File transfer', 'Web browsing'], answer: 0 },
            { q: 'IMAP differs from POP3 by:', options: ['Storing emails on server', 'Downloading emails', 'Deleting emails', 'Encrypting emails'], answer: 0 },
            { q: 'SSL stands for:', options: ['Secure Sockets Layer', 'Secure System Layer', 'Standard Security Layer', 'System Security Layer'], answer: 0 },
            { q: 'TLS stands for:', options: ['Transport Layer Security', 'Transfer Level Security', 'Transmission Layer System', 'Transport Level System'], answer: 0 },
            { q: 'Certificate authority issues:', options: ['Digital certificates', 'IP addresses', 'Domain names', 'MAC addresses'], answer: 0 }
          ]
        },
        {
          id: 'net-protocols-g2',
          title: 'Module 2',
          questions: [
            { q: 'UDP is:', options: ['Connectionless protocol', 'Connection-oriented', 'Reliable', 'Ordered delivery'], answer: 0 },
            { q: 'TCP guarantees:', options: ['Reliable ordered delivery', 'Best effort delivery', 'No delivery guarantee', 'Fast but unreliable'], answer: 0 },
            { q: 'Three-way handshake used in:', options: ['TCP connection setup', 'UDP transmission', 'IP routing', 'DNS lookup'], answer: 0 },
            { q: 'ACK in TCP stands for:', options: ['Acknowledgment', 'Access Control Key', 'Address Check', 'Authentication Code'], answer: 0 },
            { q: 'HTTP status 404 means:', options: ['Not Found', 'OK', 'Forbidden', 'Internal Error'], answer: 0 },
            { q: 'HTTP status 200 means:', options: ['OK', 'Not Found', 'Redirect', 'Error'], answer: 0 },
            { q: 'HTTP status 500 means:', options: ['Internal Server Error', 'Not Found', 'OK', 'Redirect'], answer: 0 },
            { q: 'HTTP method GET is used for:', options: ['Retrieving resources', 'Submitting data', 'Deleting resources', 'Updating resources'], answer: 0 },
            { q: 'HTTP method POST is used for:', options: ['Submitting data', 'Retrieving data', 'Deleting data', 'Updating data'], answer: 0 },
            { q: 'REST API uses:', options: ['HTTP methods for CRUD', 'FTP for data transfer', 'SMTP for queries', 'DNS for routing'], answer: 0 }
          ]
        },
        {
          id: 'net-protocols-g3',
          title: 'Module 3',
          questions: [
            { q: 'WPA2 is used for:', options: ['WiFi security', 'Email security', 'Web security', 'File security'], answer: 0 },
            { q: 'VPN creates:', options: ['Encrypted tunnel over internet', 'Local network', 'Wireless network', 'Storage network'], answer: 0 },
            { q: 'NAT translates:', options: ['Private to public IP', 'Domain to IP', 'MAC to IP', 'Port to protocol'], answer: 0 },
            { q: 'IDS stands for:', options: ['Intrusion Detection System', 'Internet Data Service', 'Integrated Defense System', 'Internal Domain Security'], answer: 0 },
            { q: 'MAC address is:', options: ['48-bit hardware address', '32-bit IP address', '128-bit address', '64-bit address'], answer: 0 },
            { q: 'ARP protocol resolves:', options: ['IP to MAC address', 'Domain to IP', 'MAC to IP', 'Port to service'], answer: 0 },
            { q: 'Switch operates at which OSI layer?', options: ['Data Link', 'Network', 'Physical', 'Application'], answer: 0 },
            { q: 'Router operates at which OSI layer?', options: ['Network', 'Data Link', 'Physical', 'Application'], answer: 0 },
            { q: 'Hub operates at which OSI layer?', options: ['Physical', 'Data Link', 'Network', 'Application'], answer: 0 },
            { q: 'Gateway connects:', options: ['Two different networks', 'Two same networks', 'Only devices', 'Only applications'], answer: 0 }
          ]
        }
      ]
    }
  ]
};
