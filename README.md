# LISMS Virtual Lab

https://tangji-nz.github.io/LISMS-Virtual-Lab/

## Local Experience

Extract the ZIP archive into a local folder while preserving its directory structure. Open `index.html` using a WebGL-compatible browser such as Chrome or Edge. No package installation or local server is required.

The EN or CN indicator in the upper-right corner shows the current language. Click it to switch languages. Original text in photographs, manufacturer names, equipment models and keyboard shortcuts remain unchanged. Landscape orientation is recommended.

- Use WASD or the arrow keys to move, Shift to move faster, mouse dragging to look around, and Q and E to turn left and right.
- On mobile devices, use the joystick on the left to move and swipe across the screen to look around.
- Approach and face a piece of equipment, then click its displayed name to view its information.
- Press L to toggle free-look mode without holding the left mouse button. The cursor is locked when permitted by the browser. If pointer lock is restricted, the cursor remains hidden, and moving it towards the edge of the viewport enables continuous rotation. Press Esc to release the cursor and F to view nearby equipment.
- Press M to access the 12 panorama stations. Press V or use the button in the lower-right corner to switch between the 3D scene and the real-world panorama. Use the mouse wheel to zoom. Field of view, yaw and pitch are shared between both modes. Press R to return to the starting position and reset the view.
- Each panorama corresponds to a single camera position. After moving freely in the 3D scene, pressing V aligns the viewpoint with the nearest estimated panorama station within the current area. Returning to the 3D scene retains that station position. Press B to restore the position before alignment while retaining the latest viewing direction. Dots on the map indicate panorama stations, and the buttons at the bottom display their station numbers.
- Click the ? button to view the controls. The 3D mode supports continuous movement, while the panorama mode uses fixed viewpoints.

## GitHub Pages

This package contains photographs of the actual laboratory. Before publishing, review the images for information displayed on screens, signage and identifiable individuals, and confirm that the necessary publication permissions have been obtained.

Upload only the files included in this package rather than the entire working directory.

1. Place the extracted files in the root directory of the `main` branch of the target GitHub repository. Ensure that `index.html`, `assets`, `models`, `rendering.js`, `lab.js`, `cell.js`, `interior.js`, `walk.js` and `three.min.js` are at the same directory level. Retain `THREE-LICENSE.txt`, the licence files under `models`, `NOTICE`, `NOTICE.md` and the source files under `source`. Do not upload only the ZIP archive.
2. Open **Settings → Pages** in the repository. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/(root)`, and save the settings.
3. Once deployment is complete, copy the website URL from the Pages settings. Verify access using a browser that is not signed in to GitHub.
4. If the repository already hosts a website, use a separate repository to avoid overwriting the existing homepage.

[GitHub Pages Publishing Guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Content and Maintenance

The 3D scene is approximately reconstructed from the LISMS Level 8 floor plan and panoramic photographs. The laboratory layout, robotic arms, conveyor system, machine tools and workshop models have been simplified. Animations and charts are provided for demonstration purposes only.

The virtual environment is not intended for dimensional measurement, equipment control or operational guidance.

- `index.html` contains the page styling and user interface. `lab.js` defines the building and scene. `cell.js` defines the robotic arms, manufacturing cell enclosure, SICK posts and area signage that displays the selected language. `interior.js` contains the serpentine conveyor system, equipment, furniture, shared partition walls and material configurations. `walk.js` controls navigation, the map, equipment information and language switching.
- `assets/view0.js` to `assets/view11.js` contain twelve 3840 × 1920 equirectangular panoramas in the following order: 0061, 0030, 0072, 0059, 0058, 0066, 0068, 0062, 0027, 0026, 0071 and 0067. The `thumb` resources contain thumbnails. The `stations` configuration at the beginning of `walk.js` stores the associated areas, estimated camera positions, horizontal texture coordinates corresponding to north, initial viewing directions and photograph IDs. Camera positions and orientations are approximately registered using visible landmarks. The photographs cannot provide positional parallax from arbitrary viewpoints.
- Three.js r160 runs locally. All resources use relative paths.

## Manufacturing Cell Verification

| Component | Reference Photographs | Implemented Layout |
| --- | --- | --- |
| Front ABB IRB 1300-11 | 0061, 0067, 0069 and ABB equipment information card | Mounted on a standalone pedestal and oriented towards the workpiece pallet |
| Window-side ABB robot | 0066, 0068 | Positioned near the diagonal brace with its arm extending upwards. The exact model has not been confirmed from the photographs |
| KUKA KR 10 | 0061, 0066, 0067, 0069 and KR 10 equipment information card | Orange robotic arm mounted on a KL 100 linear rail beside the conveyor system and machine tool |
| Franka Research 3 | 0062, 0067, 0068 and collaborative robot information card | Mounted on the blue-green assembly workstation and oriented towards the operator position |
| Manufacturing cell boundary | 0059, 0061, 0062, 0026, 0067 | Transparent front panels with blue lower panels. Transparent panels are also used on the machine tool side. The remaining two sides follow the building walls and window-side layout. Openings, posts and SICK components are approximated from visible features |

Press M to navigate to Station 04 for the manufacturing cell entrance, Station 08 for the collaborative workstation, and Station 12 to look towards the AI area and inspect the side opening. Press V to compare the 3D scene with the corresponding photographs.

Area signage numbers and panorama station numbers are independent. The three equipment information cards were obtained from the hotspot assets of the original project.

The camera positions, enclosure and equipment have not been physically measured. The SICK posts are provided for static visual representation only. The model does not represent the actual laboratory safety configuration.

## Version 4: Station-by-Station Adjustments

| Station | Photograph ID | Verification and Adjustments |
| --- | --- | --- |
| 01 | 0061 | Front conveyor return curve, reverse curve on the ABB side and upper support structure |
| 02 | 0030 | Separate workstations below the projection screen, desktop robotic arm and cabling |
| 03 | 0072 | Long wooden workbench, bench vice, drawers, storage racks and observation window |
| 04 | 0059 | Entrance cabinet, door frame and mobile tool storage rack |
| 05 | 0058 | Triple-monitor workstation, technician's office, glass door and furniture on both sides |
| 06 | 0066 | Window-side conveyor return curve and central support structure |
| 07 | 0068 | Inner serpentine curve and viewing angle towards the machine tool |
| 08 | 0062 | Instruments beside the collaborative assembly workstation, cable assemblies and tools |
| 09 | 0027 | Mobile robotic arm trolley, wall clock, printer and grouped workstations |
| 10 | 0026 | Machine tool side panel, control panel and side viewing angle |
| 11 | 0071 | Wall-mounted display, trolley and window-side sightlines |
| 12 | 0067 | View of the conveyor system and assembly workstation from the linear rail side |

The technician's office is accessible through the glass door on the left side of the entrance. It can also be accessed directly from the bottom of the M menu.

The interior furniture is approximately reconstructed from photographs taken outside the office. As this room does not have a dedicated panorama, pressing V inside the room aligns the viewpoint with Station 05 outside the door. Press B to restore the previous position.

The DM Light area and workshop share a partition wall with a transparent observation window.

The conveyor curves also reference Photograph 0069. Pallets circulate continuously along the conveyor based on the arc length of the path.

## Free Material Sources

`assets/materials.js` contains embedded 1K JPG colour maps and normal maps from the following ambientCG resources, enabling offline loading in both local and web environments.

These downloaded materials are licensed under [CC0 1.0](https://docs.ambientcg.com/license/). This licence does not alter the existing rights associated with the laboratory photographs or equipment information cards.

- [Terrazzo001](https://ambientcg.com/a/Terrazzo001) — Flooring
- [Plaster001](https://ambientcg.com/a/Plaster001) — Walls and ceilings
- [Metal032](https://ambientcg.com/a/Metal032) — Steel support structures and equipment
- [Wood049](https://ambientcg.com/a/Wood049) — Wooden workbenches
- [Fabric030](https://ambientcg.com/a/Fabric030) — Chair upholstery and fabric covers

## Version 5 Updates

- Introduced 3D meshes for the KUKA KR 10 R1100-2, ABB IRB 1300-11/0.9 and Franka Research 3. Equipment models were identified through on-site confirmation and equipment information cards from the original project. Robot configurations, mounting bases, grippers and cabling are approximated from the photographs. See [Model Sources and Conversion](models/NOTICE.md) for further details. The other window-side ABB robot, smaller robotic arms, KL 100, SICK components, EMCO Concept TURN 155 and printing equipment remain simplified representations.
- Stations 09, 11 and 03 were reviewed against Photographs 0027, 0071 and 0072, respectively. The additional partition wall in the Analytics Area was removed, while the original workshop observation window, wall clock and display were retained. Free movement between Stations 09 and 11 is supported.
- `rendering.js` loads local meshes and handles environmental reflections, ceiling lighting and static shadows. Moving conveyor pallets are excluded from static shadow calculations. The scene does not require an internet connection to download models.
- Press L to toggle free-look mode and V to switch to the real-world panorama. Pointer lock is enabled directly when permitted by the browser. If pointer lock is unavailable, moving the cursor towards the edge of the viewport enables continuous rotation. Returning the cursor towards the centre stops automatic rotation. Press Esc or L to release the cursor. The fallback mode can only control the cursor within the webpage.

## Version 6: Station-by-Station Verification

Downward viewing angles in the panoramas were used to estimate projected positions on the conveyor surface. Shared curves, mounting bases and equipment outlines visible from multiple stations were used to estimate spatial positions.

Dimensions and equipment configurations are intended for visual representation and are not based on physically measured coordinates. Each robotic arm uses a consistent configuration throughout the scene. Conveyor pallets move continuously and therefore do not always match their positions in the photographs.

Station 07 is located inside the closed conveyor loop. Press M to select Station 07 and V to compare the view with the photograph. Using the movement keys or joystick to leave this observation point returns the visitor to the walkway beside Station 01. The remaining eleven stations are accessible on foot.

| Station | Verification and Updates |
| --- | --- |
| 01 | Front conveyor return radius, front ABB mounting base, tool orientation and lower conveyor framework |
| 02 | Lower edge of the projection screen, spacing between the two desks, monitors and desktop robotic arm cabling |
| 03 | Workbench viewing direction, storage trays, hanging tools and cables |
| 04 | Entrance viewpoint, front posts and side equipment rack |
| 05 | Triple-monitor workstation, screen content and camera position |
| 06 | Window-side ABB robot, rear view of the front ABB robot, conveyor curves and storage racks |
| 07 | Viewpoint inside the conveyor loop, occlusion order between the lathe and robotic arm, and linear rail orientation |
| 08 | Franka mounting position and 3D mesh configuration, assembly workstation frame, wiring and round stool |
| 09 | Observation window, display height and foreground printing equipment position |
| 10 | Side view of the lathe and adjacent equipment from the Analytics Area |
| 11 | Display position relative to the wall clock and observation window, and ceiling light reflections |
| 12 | Viewpoint beside the linear rail, KUKA mounting base height and elbow configuration, and relative position between the forearm and straight conveyor section |

## Version 7: KUKA Cross-Station Verification

Photographs 0061, 0066, 0068, 0062 and 0067 were jointly used to fit a single static configuration of the KUKA KR 10 R1100-2.

Adjustments were made to the sliding carriage, robotic arm orientation and relative heights of the elbow and wrist. The gripper, cabling and support structures beneath the conveyor were reconstructed. Selected components of the front ABB robot and assembly workstation were also reviewed against the photographs.

Press M to select a station and V to switch between the 3D scene and the corresponding panorama.

| Station | Verification Focus | Version 6 Angular Deviation | Version 7 Angular Deviation |
| --- | --- | ---: | ---: |
| 01 | Straight conveyor section and forearm | 3.31° | 0.83° |
| 06 | Upper arm inclination and wrist extension | 2.77° | 1.23° |
| 07 | Shoulder, elbow, wrist and gripper | 5.16° | 1.55° |
| 08 | Robot outline behind the assembly workstation | 3.33° | 1.12° |
| 12 | Occlusion of the forearm by the elbow | 5.03° | 1.28° |

The evaluation method involved manually estimating the centres of the shoulder, elbow and wrist in the equirectangular panoramas. Only the elbow and wrist were used for Station 12.

For each projected reference point, the Euclidean distance between the horizontal and vertical angular differences was calculated. The mean distance was then obtained.

A total of 14 reference points were used for both fitting and verification. The reported values are fitting residuals and are affected by occlusion and manual reference point identification. They cannot be used to infer actual installation errors.

Animated pallet positions vary over time.

## Version 8: Multi-Station Verification of ABB and Franka Robots

Identifiable reference points, including mounting bases, shoulders, elbows, wrists and end effectors, were manually annotated using the panoramic coordinate system established in the previous version.

The robot configurations were jointly fitted using multiple stations. The same 3D model configuration was then reviewed against the corresponding real-world panorama at each station.

The reported error is the mean Euclidean distance between the horizontal and vertical angular differences of the reference points in the panoramas, expressed in degrees.

| Equipment | Reference Stations | Reference Points | Before Adjustment | After Adjustment |
| --- | --- | ---: | ---: | ---: |
| Front ABB IRB 1300 | 01, 06, 07, 12 | 12 | 5.10 | 1.14 |
| Window-side ABB robot | 01, 06, 07, 08 | 10 | 9.52 | 0.99 |
| Franka Research 3 | 01, 06, 07, 08, 12 | 20 | 6.13 | 1.74 |

These values are residuals of the reference points used during fitting. They are affected by occlusion, manual reference point identification and estimated camera positions. They do not represent independent measurement accuracy.

The exact model of the window-side ABB robot remains unconfirmed. Its arm segments and joints are approximately reconstructed from the real-world photographs.

Each of the three robots maintains a consistent mounting position and configuration across all panorama stations.

From Station 01, visitors can move to the right, pass the standalone yellow SICK posts and continue towards Station 08. The horizontal frame, blue panels and corresponding collision geometry between the two posts have been removed.

The white cabinet is positioned outside the enclosure on the left side of the manufacturing cell entrance.

The double doors of the storage room are located along the long western wall. Their opening direction towards the walkway follows the floor plan. The doors remain closed in the current scene.

From Station 04, visitors can look to the left to inspect the cabinet, storage room and side window of the technician's office.
