# Storey Peak FPGA // Technical Reference

A static, dependency-free technical reference for the Microsoft Azure Storey Peak
FPGA accelerator. It includes a keyboard-accessible front-side component map,
detailed interface documentation, a signal-path map, and a searchable pin
database built from the community Quartus reference design.

## What is included

- Interactive front-side hotspots for FPGA, PCIe, DDR3L, QSFP+, clocks,
  management, and power
- Transparent front-side board view with anchored component callouts
- Architecture and board-interface details
- 188 documented signal assignments with package pins, I/O standards,
  voltage, direction, connection, and confidence state
- Complete 72-bit DDR3L DQ mapping, both PCIe ×8 links, both QSFP transceiver
  banks, clocks, management I²C, and LEDs
- Responsive mobile layout, keyboard focus, reduced-motion handling, and social
  metadata
- GitHub Actions deployment to GitHub Pages

## Run locally

No install or build step is required.

```bash
npm run dev
```

Then open <http://localhost:4173>.

Validate the repository with:

```bash
npm test
```

## Publish on GitHub Pages

1. Create a GitHub repository and push this directory to its `main` branch.
2. In **Settings → Pages**, set **Source** to **GitHub Actions**.
3. The included workflow validates and deploys the site automatically.

The workflow replaces `__SITE_URL__` in the deployed artifact with the current
repository’s GitHub Pages URL so canonical and social metadata stay correct.

## Data sources and confidence

This is unofficial community documentation. Verify assignments against your
physical card revision and Quartus before using them in a design.

- [Collected Storey Peak resources and BOM](https://github.com/ruurdk/storey-peak)
- [Community Pikes Peak / Storey Peak reference design](https://github.com/j-marjanovic/pp-sp-reference-design)
- [Reference QSF used for the pin database](https://github.com/j-marjanovic/pp-sp-reference-design/blob/master/project/otma_bringup.qsf)
- [Front archival photo reference](https://theretroweb.com/expansioncard/image/hp-azure-fpga-front-684bf8ba17290084205873.jpg)

QSFP transceiver constraints are preserved as `reference-commented` because
those lines are commented in the reference QSF. The front board asset is the
supplied Storey Peak photograph with the surrounding checkerboard converted to
alpha. The image is not an electrical reference.

## License

Site code is available under the [MIT License](LICENSE). External source
material remains under its respective owners’ terms.
