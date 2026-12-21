import React, { useEffect, useRef, useState } from 'react';
import { RemoteRepoApp, SoftwarePackage, VfsNode } from '../../types/os';

interface TerminalAppProps {
  vfs: VfsNode[];
  packages: SoftwarePackage[];
  remoteApps?: RemoteRepoApp[];
  onToggleRemoteInstall?: (appId: string) => void;
  lightweightMode: boolean;
  onCreateNode: (parentId: string, name: string, type: 'folder' | 'file') => void;
}

interface TermLine {
  id: string;
  kind: 'prompt' | 'output' | 'error';
  text: string;
}

export const TerminalApp: React.FC<TerminalAppProps> = ({
  vfs,
  packages,
  remoteApps = [],
  onToggleRemoteInstall,
  lightweightMode,
  onCreateNode,
}) => {
  const [cwdId, setCwdId] = useState<string>('user');
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<TermLine[]>([
    {
      id: 'init-1',
      kind: 'output',
      text: 'UniSysDz 1.2.0 LTS — Independent Algerian Operating System (Upstream Linux 6.12.9-lts · Dual-ABI Rust Userland)',
    },
    {
      id: 'init-2',
      kind: 'output',
      text: 'Live USB Persistent Session mounted at /mnt/usb-persist. Type "help" or "unisysfetch".',
    },
  ]);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const getPathString = (folderId: string): string => {
    const parts: string[] = [];
    let curr = vfs.find((n) => n.id === folderId);
    while (curr && curr.id !== 'root') {
      parts.unshift(curr.name);
      curr = curr.parentId ? vfs.find((n) => n.id === curr!.parentId) : undefined;
    }
    return '/' + parts.join('/');
  };

  const pushLines = (lines: Omit<TermLine, 'id'>[]) => {
    setHistory((prev) => [
      ...prev,
      ...lines.map((l, idx) => ({ ...l, id: `${Date.now()}-${idx}` })),
    ]);
  };

  const runCommand = (raw: string) => {
    const cmdLine = raw.trim();
    const pathStr = getPathString(cwdId);
    const promptLine: Omit<TermLine, 'id'> = {
      kind: 'prompt',
      text: `live@unisysdz:${pathStr === '/home/live' ? '~' : pathStr}$ ${cmdLine}`,
    };

    if (!cmdLine) {
      pushLines([promptLine]);
      return;
    }

    const [cmd, ...args] = cmdLine.split(/\s+/);

    if (cmd === 'clear') {
      setHistory([]);
      return;
    }

    const children = vfs.filter((n) => !n.inTrash && n.parentId === cwdId);

    switch (cmd) {
      case 'help':
        pushLines([
          promptLine,
          {
            kind: 'output',
            text: [
              'Available UniSysDz commands:',
              '  unisysfetch     Display OS, Algerian edition info, kernel & RAM profile',
              '  uname -a        Print Linux kernel version',
              '  ls              List files in current directory',
              '  cd <dir>        Change directory (.. or folder name)',
              '  pwd             Print working directory',
              '  cat <file>      Display file contents',
              '  mkdir <name>    Create directory in live VFS',
              '  touch <name>    Create empty file in live VFS',
              '  lsblk           Show USB Live, LUKS2 Persist & protected internal disks',
              '  lsmod / lspci   Inspect loaded GPU, Wi-Fi, Audio & USB kernel drivers',
              '  dzctl           Show active unisysdz-init native Rust services',
              '  dzpkg           List installed & remote GitHub apps (repo/search/install)',
              '  dzbox           Show active Linux distro bridges (Debian/Fedora/Arch/SUSE/Alpine)',
              '  apt / dnf / pacman / zypper / apk / nix / snap',
              '                  Route distro package commands via UniSysDz compat bridge',
              '  abi             Show dual-ABI (musl + glibc) & FHS 3.0 status',
              '  cargo           Show Rust toolchain info',
              '  wine            Inspect optional Windows compatibility bridge',
              '  free            Show RAM usage (4GB/8GB optimization)',
              '  clear           Clear terminal screen',
            ].join('\n'),
          },
        ]);
        break;

      case 'unisysfetch':
      case 'rustfetch':
        pushLines([
          promptLine,
          {
            kind: 'output',
            text: [
              '  _   _       _ ____            ____       ',
              ' | | | |_ __ (_) ___| _   _ ___|  _ \\ ____ ',
              ' | | | | \'_ \\| \\___ \\| | | / __| | | |_  / ',
              ' | |_| | | | | |___) | |_| \\__ \\ |_| |/ /  ',
              '  \\___/|_| |_|_|____/ \\__, |___/____//___| ',
              '                      |___/                ',
              'OS:         UniSysDz 1.2.0 LTS "Tassili" (Independent Sovereign OS)',
              'Developer:  Slimani Salim',
              'Lineage:    Original From Scratch · Zero Parent Distro',
              'Kernel:     Upstream Linux 6.12.9-lts-amd64',
              'Init:       unisysdz-init (Rust PID 1)',
              'Compositor: unisysdz-compositor (Smithay Wayland)',
              'Shell:      unisysdz-shell 1.2.0 (Pure Rust)',
              'Packages:   dzpkg + Flatpak + AppImage + Snap + Nix + .deb/.rpm/.pkg.tar.zst/.apk',
              'Compat:     Dual-ABI (musl + glibc 2.40) · FHS 3.0 · dzbox',
              `Profile:    ${lightweightMode ? 'Lightweight (4GB RAM optimized)' : 'Full Native Desktop'}`,
              'USB Mode:   Live Boot + LUKS2 Persistent Storage (/mnt/usb-persist)',
            ].join('\n'),
          },
        ]);
        break;

      case 'uname':
        pushLines([
          promptLine,
          {
            kind: 'output',
            text: 'Linux unisysdz-live 6.12.9-lts-amd64 #1 SMP PREEMPT_DYNAMIC x86_64 GNU/Linux',
          },
        ]);
        break;

      case 'pwd':
        pushLines([promptLine, { kind: 'output', text: pathStr }]);
        break;

      case 'ls':
        pushLines([
          promptLine,
          {
            kind: 'output',
            text:
              children.length === 0
                ? '(empty)'
                : children
                    .map((c) => (c.type === 'folder' ? `${c.name}/` : c.name))
                    .join('   '),
          },
        ]);
        break;

      case 'cd': {
        const target = args[0] || '~';
        if (target === '~' || target === '/home/live') {
          setCwdId('user');
          pushLines([promptLine]);
        } else if (target === '/') {
          setCwdId('root');
          pushLines([promptLine]);
        } else if (target === '..') {
          const curr = vfs.find((n) => n.id === cwdId);
          if (curr?.parentId) setCwdId(curr.parentId);
          pushLines([promptLine]);
        } else {
          const match = children.find(
            (c) => c.type === 'folder' && c.name.toLowerCase() === target.toLowerCase()
          );
          if (match) {
            setCwdId(match.id);
            pushLines([promptLine]);
          } else {
            pushLines([
              promptLine,
              { kind: 'error', text: `cd: ${target}: No such directory` },
            ]);
          }
        }
        break;
      }

      case 'cat': {
        const target = args[0];
        if (!target) {
          pushLines([promptLine, { kind: 'error', text: 'cat: missing file operand' }]);
          break;
        }
        const match = children.find(
          (c) => c.type === 'file' && c.name.toLowerCase() === target.toLowerCase()
        );
        if (match) {
          pushLines([promptLine, { kind: 'output', text: match.content || '' }]);
        } else {
          pushLines([promptLine, { kind: 'error', text: `cat: ${target}: No such file` }]);
        }
        break;
      }

      case 'mkdir': {
        if (!args[0]) {
          pushLines([promptLine, { kind: 'error', text: 'mkdir: missing operand' }]);
        } else {
          onCreateNode(cwdId, args[0], 'folder');
          pushLines([promptLine, { kind: 'output', text: `Created directory '${args[0]}'` }]);
        }
        break;
      }

      case 'touch': {
        if (!args[0]) {
          pushLines([promptLine, { kind: 'error', text: 'touch: missing operand' }]);
        } else {
          onCreateNode(cwdId, args[0], 'file');
          pushLines([promptLine, { kind: 'output', text: `Created file '${args[0]}'` }]);
        }
        break;
      }

      case 'lsblk':
        pushLines([
          promptLine,
          {
            kind: 'output',
            text: [
              'NAME        MAJ:MIN RM   SIZE RO TYPE  MOUNTPOINTS',
              'sda           8:0    1  29.8G  0 disk  ',
              '├─sda1        8:1    1   1.8G  1 part  /run/live/medium (UniSysDz ISO)',
              '└─sda2        8:2    1  28.0G  0 part  ',
              '  └─persist 254:0    0  28.0G  0 crypt /mnt/usb-persist (LUKS2)',
              'nvme0n1     259:0    0 476.9G  1 disk  [PROTECTED — READ-ONLY IN LIVE MODE]',
            ].join('\n'),
          },
        ]);
        break;

      case 'lsmod':
      case 'lspci':
      case 'drivers':
        pushLines([
          promptLine,
          {
            kind: 'output',
            text: [
              'Kernel Drivers & Firmware Loaded (Linux 6.12.9-lts-amd64):',
              '  i915 / amdgpu      Graphics + Mesa Vulkan RADV/ANV [Active]',
              '  iwlwifi / rtw89    Wi-Fi 6E Wireless Firmware       [Active]',
              '  r8169 / igc        Gigabit / 2.5G Ethernet          [Active]',
              '  snd_hda_intel      PipeWire HD Audio + Bluetooth    [Active]',
              '  xhci_hcd / ntfs3   USB 3.2 + Windows NTFS/exFAT     [Active]',
              '  usblp / sane       CUPS Printers & USB Scanners     [Active]',
            ].join('\n'),
          },
        ]);
        break;

      case 'dzctl':
      case 'systemctl':
        pushLines([
          promptLine,
          {
            kind: 'output',
            text: [
              'SERVICE                    PID    STATE    RUNTIME',
              'unisysdz-init              1      active   Rust PID 1 Supervisor',
              'unisysdz-compositor        310    active   Smithay Wayland Compositor',
              'unisysdz-shell             412    active   Native Rust Desktop Shell',
              'unisysdz-netd              512    active   Rust Network D-Bus Bridge',
              'unisysdz-persistd          604    active   LUKS2 USB Persistence Daemon',
              'unisysdz-compatd (dzbox)   668    active   Universal Linux Dual-ABI Bridge',
              'pipewire                   540    active   PipeWire Audio Engine',
              'nftables                   —      active   Kernel Packet Filter',
            ].join('\n'),
          },
        ]);
        break;

      case 'cargo':
        pushLines([
          promptLine,
          {
            kind: 'output',
            text: 'cargo 1.84.0 (stable) — Crates: init, compositor, shell, window-manager, file-manager, dzpkg, compat (dzbox), unisysdz-netd',
          },
        ]);
        break;

      case 'dzpkg':
      case 'flatpak': {
        const sub = args[0];
        if (sub === 'repo') {
          if (args[1] === 'sync') {
            pushLines([
              promptLine,
              {
                kind: 'output',
                text: `Synced external GitHub library 'unisysdz-apps' (${remoteApps.length} optional apps indexed, 0 added to base OS).`,
              },
            ]);
          } else {
            pushLines([
              promptLine,
              {
                kind: 'output',
                text: [
                  'REPO ID         TYPE      URL',
                  'unisysdz-core   local     Base UniSysDz OS packages',
                  'unisysdz-apps   github    https://raw.githubusercontent.com/slimanisalim/unisysdz-apps/main/catalog/index.json',
                ].join('\n'),
              },
            ]);
          }
          break;
        }
        if (sub === 'search') {
          const term = (args[1] || '').toLowerCase();
          const hits = remoteApps.filter(
            (a) =>
              !term ||
              a.id.toLowerCase().includes(term) ||
              a.name.toLowerCase().includes(term) ||
              a.format.toLowerCase().includes(term)
          );
          pushLines([
            promptLine,
            {
              kind: 'output',
              text:
                hits.length === 0
                  ? `No apps found in unisysdz-apps matching '${term}'.`
                  : hits
                      .map(
                        (a) =>
                          `${a.id.padEnd(18)} ${a.version.padEnd(8)} ${a.format.padEnd(24)} ${a.installed ? '[installed]' : '[github]'}`
                      )
                      .join('\n'),
            },
          ]);
          break;
        }
        if (sub === 'install' && args[1] === '--from-github' && args[2]) {
          const targetId = args[2];
          const app = remoteApps.find((a) => a.id === targetId);
          if (!app) {
            pushLines([
              promptLine,
              { kind: 'error', text: `dzpkg: app '${targetId}' not found in unisysdz-apps GitHub catalog.` },
            ]);
          } else {
            if (!app.installed && onToggleRemoteInstall) onToggleRemoteInstall(app.id);
            pushLines([
              promptLine,
              {
                kind: 'output',
                text: [
                  `Fetching manifest: unisysdz-apps/${app.manifestPath}`,
                  `Package asset:     ${app.assetFile} (${app.sizeMb} MB · ${app.format})`,
                  app.installed
                    ? `${app.name} is already installed in /mnt/usb-persist.`
                    : `Installed ${app.name} into /mnt/usb-persist (base OS untouched).`,
                ].join('\n'),
              },
            ]);
          }
          break;
        }
        pushLines([
          promptLine,
          {
            kind: 'output',
            text: [
              ...packages
                .filter((p) => p.installed)
                .map((p) => `${p.name.padEnd(40)} ${p.version.padEnd(10)} ${p.format}`),
              ...remoteApps
                .filter((a) => a.installed)
                .map((a) => `${a.name.padEnd(40)} ${a.version.padEnd(10)} ${a.format} [github]`),
            ].join('\n'),
          },
        ]);
        break;
      }

      case 'dzbox':
        pushLines([
          promptLine,
          {
            kind: 'output',
            text: [
              'BRIDGE          DISTRO FAMILY                    FORMAT         STATUS',
              'ubuntu          Debian 12 / Ubuntu 24.04 / Mint  .deb (apt)     active',
              'fedora          Fedora 41 / RHEL 9 / AlmaLinux   .rpm (dnf)     active',
              'arch            Arch Linux / Manjaro / AUR       .pkg.tar.zst   active',
              'opensuse        openSUSE Tumbleweed / Leap       .rpm (zypper)  on-demand',
              'alpine          Alpine Linux 3.20 (native musl)  .apk (apk)     active',
              'universal       Flatpak · AppImage · Snap · Nix  portable       active',
            ].join('\n'),
          },
        ]);
        break;

      case 'abi':
      case 'ldd':
        pushLines([
          promptLine,
          {
            kind: 'output',
            text: [
              'UniSysDz Dual-ABI & FHS 3.0 Compatibility Runtime:',
              '  Native libc   : musl 1.2.5  (/lib/ld-musl-x86_64.so.1)',
              '  Compat libc   : glibc 2.40  (/lib64/ld-linux-x86-64.so.2)',
              '  Multilib 32   : i386 enabled for legacy Linux binaries & Steam/Wine',
              '  FHS Paths     : /bin, /usr/bin, /lib64, /usr/lib, /nix/store symlinked',
              '  Sandbox Layers: Flatpak, AppImage (FUSE3), Snap (snapd), Rootless Podman',
            ].join('\n'),
          },
        ]);
        break;

      case 'apt':
      case 'dpkg':
      case 'dnf':
      case 'rpm':
      case 'pacman':
      case 'zypper':
      case 'apk':
      case 'snap':
      case 'appimage':
      case 'nix': {
        const bridgeMap: Record<string, string> = {
          apt: 'ubuntu (Debian/Ubuntu .deb)',
          dpkg: 'ubuntu (Debian/Ubuntu .deb)',
          dnf: 'fedora (Fedora/RHEL .rpm)',
          rpm: 'fedora (Fedora/RHEL/SUSE .rpm)',
          pacman: 'arch (Arch/Manjaro .pkg.tar.zst)',
          zypper: 'opensuse (openSUSE .rpm)',
          apk: 'alpine (Alpine native musl .apk)',
          snap: 'snapd userspace bridge',
          appimage: 'FUSE3 AppImage launcher',
          nix: '/nix/store reproducible profile',
        };
        pushLines([
          promptLine,
          {
            kind: 'output',
            text: [
              `[unisysdz-compatd] Routing '${cmd}' through ${bridgeMap[cmd]}...`,
              `Target: ${args.length > 0 ? args.join(' ') : '(status check — pass package name to install)'}`,
              'Host Wayland, PipeWire audio, Mesa Vulkan, and ~/ files are forwarded seamlessly.',
            ].join('\n'),
          },
        ]);
        break;
      }

      case 'wine':
        pushLines([
          promptLine,
          {
            kind: 'output',
            text: 'wine-9.0 (UniSysDz Prefix: ~/.local/share/bottles/win64-default · DXVK 2.4 enabled)',
          },
        ]);
        break;

      case 'free':
        pushLines([
          promptLine,
          {
            kind: 'output',
            text: lightweightMode
              ? 'Mem: 3.8Gi total | 580Mi used | 3.2Gi available (Lightweight Mode + zram)'
              : 'Mem: 7.7Gi total | 890Mi used | 6.8Gi available (Full Hybrid Mode + zram)',
          },
        ]);
        break;

      default:
        pushLines([
          promptLine,
          { kind: 'error', text: `${cmd}: command not found. Type "help" for available commands.` },
        ]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runCommand(input);
    setInput('');
  };

  const pathStr = getPathString(cwdId);

  return (
    <div
      dir="ltr"
      className="flex flex-col h-full bg-slate-950 text-slate-100 font-mono text-xs p-3 overflow-hidden"
    >
      <div className="flex-1 overflow-y-auto space-y-2 pr-1">
        {history.map((item) => (
          <div
            key={item.id}
            className={`whitespace-pre-wrap break-words leading-relaxed ${
              item.kind === 'prompt'
                ? 'text-amber-400 font-semibold'
                : item.kind === 'error'
                ? 'text-rose-400'
                : 'text-slate-300'
            }`}
          >
            {item.text}
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      <form onSubmit={handleSubmit} className="flex items-center gap-2 pt-2 border-t border-slate-800 mt-2">
        <span className="text-emerald-400 font-semibold shrink-0">
          live@unisysdz:{pathStr === '/home/live' ? '~' : pathStr}$
        </span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          autoFocus
          placeholder="unisysfetch"
          className="flex-1 bg-transparent text-slate-100 focus:outline-none placeholder:text-slate-600"
        />
      </form>
    </div>
  );
};
