
export interface SubchapterMeta {
  slug: string;
  number: string;
  title: string;
  chapterNumber: string;
  status: "published" | "planned";
}

export interface ChapterGroup {
  number: string;
  title: string;
  part: string;
  subchapters: SubchapterMeta[];
}

export const BOOK_CHAPTERS: ChapterGroup[] = [
  {
    number: "01",
    title: "Códigos, Sinais e Bits",
    part: "Parte I · Códigos & Bits",
    subchapters: [
      {
        slug: "1-1-comunicar-a-distancia",
        number: "1.1",
        title: "Códigos e sinais à distância",
        chapterNumber: "01",
        status: "published",
      },
      {
        slug: "1-2-telegrafo-e-morse",
        number: "1.2",
        title: "Telégrafo e código Morse",
        chapterNumber: "01",
        status: "published",
      },
      {
        slug: "1-3-arvore-prefixos-e-pausa",
        number: "1.3",
        title: "Árvore binária e prefixos",
        chapterNumber: "01",
        status: "published",
      },
      {
        slug: "1-4-braille-e-modos",
        number: "1.4",
        title: "Braille e indicadores de modo",
        chapterNumber: "01",
        status: "published",
      },
      {
        slug: "1-5-sinal-codigo-bit-e-byte",
        number: "1.5",
        title: "Sinal, código, bit e byte",
        chapterNumber: "01",
        status: "published",
      },
    ],
  },
  {
    number: "02",
    title: "Sistemas Numéricos",
    part: "Parte I · Códigos & Bits",
    subchapters: [
      {
        slug: "2-1-romanos-e-abacos",
        number: "2.1",
        title: "Algarismos romanos e ábacos",
        chapterNumber: "02",
        status: "published",
      },
      {
        slug: "2-2-sistema-posicional-e-zero",
        number: "2.2",
        title: "Sistema posicional e zero",
        chapterNumber: "02",
        status: "published",
      },
      {
        slug: "2-3-contagem-bases-e-vai-um",
        number: "2.3",
        title: "Bases 10, 8 e 2",
        chapterNumber: "02",
        status: "published",
      },
      {
        slug: "2-4-binario-nibbles-e-hex",
        number: "2.4",
        title: "Nibbles e hexadecimal",
        chapterNumber: "02",
        status: "published",
      },
      {
        slug: "2-5-conversoes-e-limites",
        number: "2.5",
        title: "Conversões e inteiros sem sinal",
        chapterNumber: "02",
        status: "published",
      },
      {
        slug: "2-6-deteccao-de-erros-paridade-checksums",
        number: "2.6",
        title: "Paridade e checksums",
        chapterNumber: "02",
        status: "published",
      },
    ],
  },
  {
    number: "03",
    title: "Representação de Dados",
    part: "Parte I · Códigos & Bits",
    subchapters: [
      {
        slug: "3-1-negativos-e-complemento-de-2",
        number: "3.1",
        title: "Sinal-magnitude e complemento de 2",
        chapterNumber: "03",
        status: "published",
      },
      {
        slug: "3-2-aritmetica-extensao-e-overflow",
        number: "3.2",
        title: "Aritmética, extensão de sinal e overflow",
        chapterNumber: "03",
        status: "published",
      },
      {
        slug: "3-3-fracoes-ponto-fixo-e-flutuante",
        number: "3.3",
        title: "Ponto fixo e ponto flutuante",
        chapterNumber: "03",
        status: "published",
      },
      {
        slug: "3-4-ieee-754-precisao-nan-subnormais",
        number: "3.4",
        title: "IEEE 754: precisão, NaN e subnormais",
        chapterNumber: "03",
        status: "published",
      },
      {
        slug: "3-5-texto-ascii-unicode-utf8",
        number: "3.5",
        title: "ASCII, Unicode e UTF-8",
        chapterNumber: "03",
        status: "published",
      },
    ],
  },
  {
    number: "04",
    title: "Lógica Booleana",
    part: "Parte II · Lógica Digital & Memória Física",
    subchapters: [
      {
        slug: "4-1-algebra-booleana-e-tabelas-verdade",
        number: "4.1",
        title: "Álgebra booleana e tabelas-verdade",
        chapterNumber: "04",
        status: "published",
      },
      {
        slug: "4-2-identidades-e-leis-de-de-morgan",
        number: "4.2",
        title: "Identidades e Leis de De Morgan",
        chapterNumber: "04",
        status: "published",
      },
      {
        slug: "4-3-da-tabela-verdade-a-expressao",
        number: "4.3",
        title: "Soma de produtos e síntese booleana",
        chapterNumber: "04",
        status: "published",
      },
      {
        slug: "4-4-universalidade-nand-e-nor",
        number: "4.4",
        title: "Universalidade de NAND e NOR",
        chapterNumber: "04",
        status: "published",
      },
    ],
  },
  {
    number: "05",
    title: "Eletricidade, Relés e CMOS",
    part: "Parte II · Lógica Digital & Memória Física",
    subchapters: [
      {
        slug: "5-1-anatomia-de-um-circuito",
        number: "5.1",
        title: "Tensão, corrente e resistência",
        chapterNumber: "05",
        status: "published",
      },
      {
        slug: "5-2-telegrafo-longa-distancia-e-rele",
        number: "5.2",
        title: "Relés eletromecânicos",
        chapterNumber: "05",
        status: "published",
      },
      {
        slug: "5-3-transistores-nmos-e-pmos",
        number: "5.3",
        title: "Transistores nMOS e pMOS",
        chapterNumber: "05",
        status: "published",
      },
      {
        slug: "5-4-portas-not-nand-nor-cmos",
        number: "5.4",
        title: "Portas NOT, NAND e NOR em CMOS",
        chapterNumber: "05",
        status: "published",
      },
      {
        slug: "5-5-portas-compostas-e-xor-em-circuitos",
        number: "5.5",
        title: "Portas compostas, XOR e atraso",
        chapterNumber: "05",
        status: "published",
      },
    ],
  },
  {
    number: "06",
    title: "Lógica Combinacional",
    part: "Parte II · Lógica Digital & Memória Física",
    subchapters: [
      {
        slug: "6-1-half-adder-e-full-adder",
        number: "6.1",
        title: "Half-adder e full-adder",
        chapterNumber: "06",
        status: "published",
      },
      {
        slug: "6-2-ripple-carry-adder-e-subtrator",
        number: "6.2",
        title: "Ripple-carry adder e subtrator",
        chapterNumber: "06",
        status: "published",
      },
      {
        slug: "6-3-decodificadores",
        number: "6.3",
        title: "Decodificadores",
        chapterNumber: "06",
        status: "published",
      },
      {
        slug: "6-4-multiplexadores",
        number: "6.4",
        title: "Multiplexadores",
        chapterNumber: "06",
        status: "published",
      },
      {
        slug: "6-5-carry-lookahead-multiplicador-shifter",
        number: "6.5",
        title: "Carry-lookahead, array multiplier e shifter",
        chapterNumber: "06",
        status: "published",
      },
      {
        slug: "6-6-alu-operacoes-bit-a-bit-flags",
        number: "6.6",
        title: "ALU, operações bit a bit e flags",
        chapterNumber: "06",
        status: "published",
      },
    ],
  },
  {
    number: "07",
    title: "Clock, Estado e Memória",
    part: "Parte II · Lógica Digital & Memória Física",
    subchapters: [
      { slug: "7-1-realimentacao-estado-e-clock", number: "7.1", title: "Realimentação e sinal de clock", chapterNumber: "07", status: "published" },
      { slug: "7-2-latches-sr-e-d", number: "7.2", title: "Latches SR e D", chapterNumber: "07", status: "published" },
      { slug: "7-3-flip-flops-registradores-contadores", number: "7.3", title: "Flip-flops, registradores e contadores", chapterNumber: "07", status: "published" },
      { slug: "7-4-propagacao-setup-hold-metaestabilidade", number: "7.4", title: "Propagação, setup, hold e metaestabilidade", chapterNumber: "07", status: "published" },
      { slug: "7-5-maquinas-de-estados-finitos", number: "7.5", title: "Máquinas de estados finitos", chapterNumber: "07", status: "published" },
      { slug: "7-6-memoria-ram", number: "7.6", title: "Memória RAM", chapterNumber: "07", status: "planned" },
      { slug: "7-6-sram-dram-refresh", number: "7.7", title: "SRAM, DRAM e refresh", chapterNumber: "07", status: "published" },
      { slug: "7-7-organizacao-da-ram-e-endianness", number: "7.8", title: "Organização da RAM e endianness", chapterNumber: "07", status: "published" },
      { slug: "7-8-rom-memoria-nao-volatil-boot", number: "7.9", title: "ROM, memória não volátil e boot", chapterNumber: "07", status: "published" },
    ],
  },
  {
    number: "08",
    title: "Barramentos, Programa Armazenado e von Neumann",
    part: "Parte III · Arquitetura do Processador",
    subchapters: [
      { slug: "8-1-contencao-e-buffers-tri-state", number: "8.1", title: "Contenção elétrica e buffers tri-state", chapterNumber: "08", status: "planned" },
      { slug: "8-2-programa-armazenado-e-mapa-de-memoria", number: "8.2", title: "Programa armazenado e mapa unificado de memória", chapterNumber: "08", status: "planned" },
      { slug: "8-3-registradores-pc-ir-mar-mdr", number: "8.3", title: "Registradores PC, IR, MAR e MDR", chapterNumber: "08", status: "planned" },
      { slug: "8-4-ciclo-fetch-decode-execute", number: "8.4", title: "Ciclo Fetch–Decode–Execute e inicialização pelo reset", chapterNumber: "08", status: "planned" },
    ],
  },
  {
    number: "09",
    title: "Conjunto de Instruções (ISA) e Datapath RISC-V",
    part: "Parte III · Arquitetura do Processador",
    subchapters: [
      { slug: "9-1-contrato-isa-e-modelo-rv32i", number: "9.1", title: "O contrato da ISA e o modelo RV32I", chapterNumber: "09", status: "planned" },
      { slug: "9-2-formatos-de-instrucao-e-imediatos", number: "9.2", title: "Formatos de instrução e geração de imediatos", chapterNumber: "09", status: "planned" },
      { slug: "9-3-instrucoes-aritmeticas-logicas-e-memoria", number: "9.3", title: "Instruções aritméticas, lógicas e load/store", chapterNumber: "09", status: "planned" },
      { slug: "9-4-desvios-condicionais-e-saltos", number: "9.4", title: "Desvios condicionais e saltos", chapterNumber: "09", status: "planned" },
      { slug: "9-5-datapath-ciclo-unico-e-controle", number: "9.5", title: "Datapath completo de ciclo único e unidade de controle", chapterNumber: "09", status: "planned" },
      { slug: "9-6-risc-cisc-e-64-bits", number: "9.6", title: "RISC vs. CISC e extensão para 64 bits", chapterNumber: "09", status: "planned" },
    ],
  },
  {
    number: "10",
    title: "Assembly, Pilha e Linking Estático",
    part: "Parte IV · Assembly, C & Compiladores",
    subchapters: [
      { slug: "10-1-mnemonicos-rotulos-e-codigo-de-maquina", number: "10.1", title: "Mnemônicos, rótulos e código de máquina", chapterNumber: "10", status: "planned" },
      { slug: "10-2-pseudo-instrucoes-diretivas-e-secoes", number: "10.2", title: "Pseudo-instruções, diretivas e seções", chapterNumber: "10", status: "planned" },
      { slug: "10-3-pilha-e-sub-rotinas", number: "10.3", title: "A pilha em memória e chamadas de sub-rotinas", chapterNumber: "10", status: "planned" },
      { slug: "10-4-montador-em-duas-passagens", number: "10.4", title: "Montador em duas passagens", chapterNumber: "10", status: "planned" },
      { slug: "10-5-arquivos-objeto-elf-e-linking-estatico", number: "10.5", title: "Arquivos objeto ELF e linking estático", chapterNumber: "10", status: "planned" },
    ],
  },
  {
    number: "11",
    title: "C na Máquina: ABI, Ponteiros e Memória",
    part: "Parte IV · Assembly, C & Compiladores",
    subchapters: [
      { slug: "11-1-variaveis-tipos-e-expressoes", number: "11.1", title: "Variáveis, tipos e expressões em registradores", chapterNumber: "11", status: "planned" },
      { slug: "11-2-condicionais-lacos-e-jump-tables", number: "11.2", title: "Condicionais, laços e jump tables", chapterNumber: "11", status: "planned" },
      { slug: "11-3-abi-stack-frames-e-buffer-overflow", number: "11.3", title: "ABI, stack frames e buffer overflow", chapterNumber: "11", status: "planned" },
      { slug: "11-4-ponteiros-arrays-structs-e-alinhamento", number: "11.4", title: "Ponteiros, arrays, structs e alinhamento", chapterNumber: "11", status: "planned" },
      { slug: "11-5-alocacao-dinamica-e-heap", number: "11.5", title: "Alocação dinâmica e estrutura interna do heap", chapterNumber: "11", status: "planned" },
    ],
  },
  {
    number: "12",
    title: "Compiladores, Bytecode, JIT e Runtimes",
    part: "Parte IV · Assembly, C & Compiladores",
    subchapters: [
      { slug: "12-1-analise-lexica-parsing-e-ast", number: "12.1", title: "Análise léxica, parsing e AST", chapterNumber: "12", status: "planned" },
      { slug: "12-2-ir-ssa-otimizacao-e-registradores", number: "12.2", title: "Representação intermediária (SSA), otimização e alocação de registradores", chapterNumber: "12", status: "planned" },
      { slug: "12-3-interpretadores-e-maquinas-de-bytecode", number: "12.3", title: "Interpretadores e máquinas virtuais de bytecode", chapterNumber: "12", status: "planned" },
      { slug: "12-4-compilacao-jit", number: "12.4", title: "Compilação Just-In-Time (JIT)", chapterNumber: "12", status: "planned" },
      { slug: "12-5-garbage-collection-e-camadas", number: "12.5", title: "Garbage Collection e a pilha completa de abstrações", chapterNumber: "12", status: "planned" },
    ],
  },
  {
    number: "13",
    title: "Pipeline, Hazards e Predição de Desvios",
    part: "Parte V · Microarquitetura de Alto Desempenho",
    subchapters: [
      { slug: "13-1-ciclo-unico-e-pipeline-5-estagios", number: "13.1", title: "Caminho crítico do ciclo único e pipeline de 5 estágios", chapterNumber: "13", status: "planned" },
      { slug: "13-2-hazards-estruturais-dados-e-forwarding", number: "13.2", title: "Hazards estruturais, hazards de dados e forwarding", chapterNumber: "13", status: "planned" },
      { slug: "13-3-hazards-de-controle-e-flush", number: "13.3", title: "Hazards de controle e penalidade de desvio", chapterNumber: "13", status: "planned" },
      { slug: "13-4-preditores-de-desvios-btb-e-ras", number: "13.4", title: "Predição dinâmica de desvios, BTB e RAS", chapterNumber: "13", status: "planned" },
      { slug: "13-5-potencia-dinamica-e-escala-de-dennard", number: "13.5", title: "Potência dinâmica, corrente de fuga e fim da escala de Dennard", chapterNumber: "13", status: "planned" },
    ],
  },
  {
    number: "14",
    title: "DRAM Moderna e Hierarquia de Caches",
    part: "Parte V · Microarquitetura de Alto Desempenho",
    subchapters: [
      { slug: "14-1-memory-wall-e-dram-ddr", number: "14.1", title: "Memory Wall e funcionamento da DRAM DDR moderna", chapterNumber: "14", status: "planned" },
      { slug: "14-2-localidade-e-hierarquia-de-memoria", number: "14.2", title: "Princípio da localidade e a pirâmide de memória", chapterNumber: "14", status: "planned" },
      { slug: "14-3-mapeamento-de-cache-e-3cs", number: "14.3", title: "Organização de cache: mapeamento direto, associativo e os 3Cs", chapterNumber: "14", status: "planned" },
      { slug: "14-4-substituicao-escrita-e-icache-dcache", number: "14.4", title: "Substituição, políticas de escrita e caches L1 separadas", chapterNumber: "14", status: "planned" },
      { slug: "14-5-caches-multinivel-mshr-e-prefetching", number: "14.5", title: "Hierarquia L1/L2/L3, MSHRs e hardware prefetching", chapterNumber: "14", status: "planned" },
    ],
  },
  {
    number: "15",
    title: "Superescalar, Execução Fora de Ordem e SIMD",
    part: "Parte V · Microarquitetura de Alto Desempenho",
    subchapters: [
      { slug: "15-1-ilp-e-emissao-superescalar", number: "15.1", title: "Paralelismo em nível de instrução (ILP) e emissão superescalar", chapterNumber: "15", status: "planned" },
      { slug: "15-2-dependencias-falsas-e-renomeacao", number: "15.2", title: "Dependências falsas e renomeação de registradores", chapterNumber: "15", status: "planned" },
      { slug: "15-3-despacho-dinamico-e-tomasulo", number: "15.3", title: "Despacho dinâmico e algoritmo de Tomasulo", chapterNumber: "15", status: "planned" },
      { slug: "15-4-reorder-buffer-e-execucao-especulativa", number: "15.4", title: "Reorder Buffer (ROB) e execução especulativa precisa", chapterNumber: "15", status: "planned" },
      { slug: "15-5-paralelismo-de-dados-simd", number: "15.5", title: "Paralelismo de dados: registradores vetoriais e SIMD", chapterNumber: "15", status: "planned" },
    ],
  },
  {
    number: "16",
    title: "Entrada/Saída, Interrupções, DMA, Display e Boot",
    part: "Parte VI · Sistema Operacional, Armazenamento & Redes",
    subchapters: [
      { slug: "16-1-mmio-e-barramentos-de-io", number: "16.1", title: "Memory-Mapped I/O (MMIO) e interconexão de periféricos", chapterNumber: "16", status: "planned" },
      { slug: "16-2-polling-e-interrupcoes", number: "16.2", title: "Polling, controladores e vetores de interrupção", chapterNumber: "16", status: "planned" },
      { slug: "16-3-direct-memory-access-dma", number: "16.3", title: "Direct Memory Access (DMA)", chapterNumber: "16", status: "planned" },
      { slug: "16-4-audio-pcm-framebuffer-e-display", number: "16.4", title: "Periféricos humanos, áudio PCM e framebuffer de vídeo", chapterNumber: "16", status: "planned" },
      { slug: "16-5-privilegio-excecoes-e-syscalls", number: "16.5", title: "Níveis de privilégio, exceções e syscalls", chapterNumber: "16", status: "planned" },
      { slug: "16-6-firmware-e-cadeia-de-boot", number: "16.6", title: "Da energia ligada ao kernel: firmware e cadeia de boot", chapterNumber: "16", status: "planned" },
    ],
  },
  {
    number: "17",
    title: "Memória Virtual, Paginação e MMU",
    part: "Parte VI · Sistema Operacional, Armazenamento & Redes",
    subchapters: [
      { slug: "17-1-enderecos-virtuais-fisicos-e-mmu", number: "17.1", title: "Isolamento e tradução de endereços pela MMU", chapterNumber: "17", status: "planned" },
      { slug: "17-2-tabelas-de-paginas-multinivel-e-page-faults", number: "17.2", title: "Tabelas de páginas multinível e page faults", chapterNumber: "17", status: "planned" },
      { slug: "17-3-tlb-e-traducao-rapida", number: "17.3", title: "TLB e aceleração da tradução", chapterNumber: "17", status: "planned" },
      { slug: "17-4-memoria-virtual-e-caches-vipt", number: "17.4", title: "Interação entre memória virtual e caches (VIPT)", chapterNumber: "17", status: "planned" },
      { slug: "17-5-cow-mmap-linking-dinamico-e-wx", number: "17.5", title: "Copy-on-Write, mmap, linking dinâmico e W^X", chapterNumber: "17", status: "planned" },
    ],
  },
  {
    number: "18",
    title: "Processos, Threads e Escalonamento",
    part: "Parte VI · Sistema Operacional, Armazenamento & Redes",
    subchapters: [
      { slug: "18-1-processos-loader-elf-e-fork-exec", number: "18.1", title: "Anatomia de um processo, loader ELF e fork/exec", chapterNumber: "18", status: "planned" },
      { slug: "18-2-timer-interrupt-e-context-switch", number: "18.2", title: "Timer interrupt e mecânica da troca de contexto", chapterNumber: "18", status: "planned" },
      { slug: "18-3-threads-e-coroutines", number: "18.3", title: "Threads de kernel, threads de usuário e coroutines", chapterNumber: "18", status: "planned" },
      { slug: "18-4-escalonamento-de-cpu", number: "18.4", title: "Políticas de escalonamento de CPU", chapterNumber: "18", status: "planned" },
      { slug: "18-5-ipc-pipes-sinais-e-memoria-compartilhada", number: "18.5", title: "Comunicação entre processos (IPC): pipes, sinais e memória compartilhada", chapterNumber: "18", status: "planned" },
    ],
  },
  {
    number: "19",
    title: "Armazenamento Persistente e Sistemas de Arquivos",
    part: "Parte VI · Sistema Operacional, Armazenamento & Redes",
    subchapters: [
      { slug: "19-1-arquitetura-ssd-ftl-e-nvme", number: "19.1", title: "Arquitetura interna de SSDs, FTL e NVMe", chapterNumber: "19", status: "planned" },
      { slug: "19-2-sistemas-de-arquivos-inodes-e-diretorios", number: "19.2", title: "Sistemas de arquivos: inodes, diretórios e links", chapterNumber: "19", status: "planned" },
      { slug: "19-3-vfs-page-cache-e-fsync", number: "19.3", title: "VFS, page cache e o contrato de fsync", chapterNumber: "19", status: "planned" },
      { slug: "19-4-crash-consistency-journaling-e-cow", number: "19.4", title: "Consistência contra quedas de energia: journaling e Copy-on-Write", chapterNumber: "19", status: "planned" },
    ],
  },
  {
    number: "20",
    title: "Redes: Da Placa de Rede aos Sockets, TCP/IP e TLS",
    part: "Parte VI · Sistema Operacional, Armazenamento & Redes",
    subchapters: [
      { slug: "20-1-nic-dma-ring-buffers-e-pacotes", number: "20.1", title: "Placa de rede (NIC), ring buffers em DMA e recepção de pacotes", chapterNumber: "20", status: "planned" },
      { slug: "20-2-ethernet-mac-crc-e-switches", number: "20.2", title: "Enquadramento local: Ethernet, MAC, CRC e switches", chapterNumber: "20", status: "planned" },
      { slug: "20-3-roteamento-ip-mtu-e-dns", number: "20.3", title: "Roteamento inter-redes: IP, MTU, tabelas de rotas e DNS", chapterNumber: "20", status: "planned" },
      { slug: "20-4-transporte-udp-e-tcp", number: "20.4", title: "Transporte fim a fim: UDP, TCP, janelas e congestionamento", chapterNumber: "20", status: "planned" },
      { slug: "20-5-criptografia-e-tls", number: "20.5", title: "Criptografia de sistema e transporte seguro (TLS/HTTPS)", chapterNumber: "20", status: "planned" },
      { slug: "20-6-sockets-epoll-e-io-uring", number: "20.6", title: "API de sockets e I/O multiplexado (epoll e io_uring)", chapterNumber: "20", status: "planned" },
    ],
  },
  {
    number: "21",
    title: "Multicore, Coerência de Cache e Concorrência",
    part: "Parte VII · Paralelismo, Aceleradores & Sistemas Modernos",
    subchapters: [
      { slug: "21-1-multicore-coerencia-mesi-e-false-sharing", number: "21.1", title: "Arquitetura multicore, protocolo MESI e false sharing", chapterNumber: "21", status: "planned" },
      { slug: "21-2-store-buffers-e-consistencia-de-memoria", number: "21.2", title: "Store buffers e modelos de consistência de memória", chapterNumber: "21", status: "planned" },
      { slug: "21-3-instrucoes-atomicas-e-fences", number: "21.3", title: "Instruções atômicas (CAS, LR/SC) e memory fences", chapterNumber: "21", status: "planned" },
      { slug: "21-4-spinlocks-futex-e-mutexes", number: "21.4", title: "Spinlocks, futex, mutexes e variáveis de condição", chapterNumber: "21", status: "planned" },
      { slug: "21-5-deadlock-e-estruturas-lock-free", number: "21.5", title: "Deadlock, inversão de prioridade e programação lock-free", chapterNumber: "21", status: "planned" },
    ],
  },
  {
    number: "22",
    title: "GPUs, Pipeline Gráfico, SIMT e Aceleradores de IA",
    part: "Parte VII · Paralelismo, Aceleradores & Sistemas Modernos",
    subchapters: [
      { slug: "22-1-pipeline-grafico-rasterizacao-e-shaders", number: "22.1", title: "Do triângulo 3D ao pixel: pipeline gráfico e shaders", chapterNumber: "22", status: "planned" },
      { slug: "22-2-arquitetura-gpu-sms-warps-e-simt", number: "22.2", title: "Arquitetura de vazão: SMs, warps e execução SIMT", chapterNumber: "22", status: "planned" },
      { slug: "22-3-memoria-gpu-coalescing-e-shared-memory", number: "22.3", title: "Memória na GPU: HBM/GDDR, coalescing e shared memory", chapterNumber: "22", status: "planned" },
      { slug: "22-4-intensidade-aritmetica-roofline-e-tiling", number: "22.4", title: "Intensidade aritmética, modelo Roofline e tiling", chapterNumber: "22", status: "planned" },
      { slug: "22-5-precisao-reduzida-e-tensor-cores", number: "22.5", title: "Precisão reduzida, arranjos sistólicos e Tensor Cores", chapterNumber: "22", status: "planned" },
    ],
  },
  {
    number: "23",
    title: "Virtualização, Containers e Segurança Arquitetural",
    part: "Parte VII · Paralelismo, Aceleradores & Sistemas Modernos",
    subchapters: [
      { slug: "23-1-virtualizacao-trap-and-emulate-e-hypervisors", number: "23.1", title: "Máquinas virtuais, trap-and-emulate e extensões de CPU", chapterNumber: "23", status: "planned" },
      { slug: "23-2-paginacao-aninhada-ept-e-iommu", number: "23.2", title: "Paginação aninhada (EPT), virtio e IOMMU", chapterNumber: "23", status: "planned" },
      { slug: "23-3-containers-namespaces-e-cgroups", number: "23.3", title: "Containers por dentro: namespaces e cgroups", chapterNumber: "23", status: "planned" },
      { slug: "23-4-defesas-em-hardware-tpm-e-secure-boot", number: "23.4", title: "Defesas em hardware, TPM e Secure Boot", chapterNumber: "23", status: "planned" },
      { slug: "23-5-canais-laterais-meltdown-e-spectre", number: "23.5", title: "Canais laterais microarquiteturais: Meltdown e Spectre", chapterNumber: "23", status: "planned" },
    ],
  },
];

export const ALL_SUBCHAPTERS: SubchapterMeta[] = BOOK_CHAPTERS.flatMap(
  (ch) => ch.subchapters
);
