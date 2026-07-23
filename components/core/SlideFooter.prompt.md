Absolute-positioned footer chrome every slide carries: site URL bottom-left (tracked, uppercase, Michroma), page counter bottom-right. Mount inside a `position:relative` slide root sized 1920x1080.

```jsx
<section style={{position:'relative', width:1920, height:1080}}>
  …
  <SlideFooter page={3} total={22} tone="dark" />
</section>
```
