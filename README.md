# scholar-pac

These proxy auto-config (PAC) files route selected publisher and digital-library
sites through an institutional connection. Other sites connect directly.

| Setup | PAC file | Prerequisite |
| --- | --- | --- |
| UFMG proxy | [ufmg.pac](ufmg.pac) | A minhaUFMG account with proxy access |
| Custom SSH proxy | [scholar.pac](scholar.pac) | SSH access to a machine with institutional access |

## UFMG proxy

Use `ufmg.pac` with UFMG's HTTP proxy at `150.164.255.201:3128`. The browser
uses this endpoint for both HTTP and HTTPS publisher URLs. This setup connects
to UFMG's proxy directly and works independently of the SSH tunnel.

Load the [raw UFMG PAC URL](https://raw.githubusercontent.com/fbartelt/scholar-pac/master/ufmg.pac)
using the browser instructions below. Open a supported publisher site such as
[IEEE Xplore](https://ieeexplore.ieee.org/) and enter your minhaUFMG username and
password when the browser prompts for proxy authentication.

See the [official UFMG proxy settings](https://www.ufmg.br/dti/faq/como-configurar-o-proxy/).

## Custom SSH proxy

Add an entry like this to `~/.ssh/config`. Replace the hostname and username
with those of your school or lab machine.

```sshconfig
Host tunnel-name
    HostName lab.example.edu
    Port 22
    User yourusername
    DynamicForward 127.0.0.1:1080
    ExitOnForwardFailure yes
    TCPKeepAlive yes
    Compression yes
    ServerAliveInterval 60
    ServerAliveCountMax 60
```

Connect to your VPN first if your lab machine requires it, then run
`ssh -N tunnel-name` to start the SOCKS5 tunnel. Leave it running while you
browse and press **Ctrl+C** to close it. To start it in the background, use
`ssh -f -N tunnel-name`.

Load the [raw SSH PAC URL](https://raw.githubusercontent.com/fbartelt/scholar-pac/master/scholar.pac)
using the browser instructions below.

See `man ssh` and `man ssh_config` for the SSH options. Further reading includes
[SSH Hacks](https://matt.might.net/articles/ssh-hacks/) and
[Simplify Your Life With an SSH Config File](https://nerderati.com/simplify-your-life-with-an-ssh-config-file/).

## Browser setup

### Firefox

1. Open **Settings → General → Proxy Settings → Configure Proxy**. In some
   versions, this is **Network Settings → Settings**.
2. Select **Automatic proxy configuration URL** and paste the raw URL for
   your chosen setup.

   **UFMG proxy**

   ```text
   https://raw.githubusercontent.com/fbartelt/scholar-pac/master/ufmg.pac
   ```

   **Custom SSH proxy**

   ```text
   https://raw.githubusercontent.com/fbartelt/scholar-pac/master/scholar.pac
   ```

   For a local copy, use a URL such as `file:///home/you/scholar-pac/ufmg.pac`.
3. For the SSH setup, enable **Proxy DNS when using SOCKS v5** if Firefox
   shows that option.
4. Click **OK**, then open a publisher site such as IEEE Xplore to verify
   institutional access.

### Chrome and Chromium

Close any running browser windows, then launch the browser with
`--proxy-pac-url` and the raw URL for your chosen setup. On Linux, this
command launches Chrome with the UFMG setup.

```sh
google-chrome --proxy-pac-url="https://raw.githubusercontent.com/fbartelt/scholar-pac/master/ufmg.pac"
```

On Windows, right-click your Chrome shortcut, select **Properties → Shortcut**,
and append the `--proxy-pac-url` argument to the **Target** field, after the
path to `chrome.exe`. Keep the shortcut's existing executable path. A typical
**Target** for the UFMG setup looks like this.

```text
"C:\Program Files\Google\Chrome\Application\chrome.exe" --proxy-pac-url="https://raw.githubusercontent.com/fbartelt/scholar-pac/master/ufmg.pac"
```

Click **OK** and launch Chrome from that shortcut.

For the custom SSH setup, start the tunnel and use the raw URL for `scholar.pac`
in the launch command or shortcut.

## Contributing

Pull requests that add publisher or digital-library domains are welcome.
Update both PAC files so they continue to cover the same sites.
