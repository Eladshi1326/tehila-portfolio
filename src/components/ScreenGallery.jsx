// המסכים של פרויקט. לכל פרויקט יכולים להיות:
// board: לוח מוקאפים אחד עם כל המסכים
// siteScreens: מסכי אתר בגודל מלא, אחד מתחת לשני, עם שם מתחת לכל מסך
// wideScreens: שני מסכי מחשב זה לצד זה
// appScreens: מסכי טלפון ברשת, עם שם מתחת לכל מסך
import styles from './ScreenGallery.module.css';

export default function ScreenGallery({ project }) {
  const { board, siteScreens, wideScreens, appScreens, name } = project;
  const hasBothKinds = siteScreens && appScreens;

  return (
    <div className={styles.gallery}>
      {board && (
        <div className={styles.board}>
          <img src={board} alt={`המסכים של ${name}`} loading="lazy" />
        </div>
      )}

      {siteScreens && (
        <>
          {hasBothKinds && <h3 className={styles.groupTitle}>האתר</h3>}
          {siteScreens.map((screen) => (
            <figure key={screen.image} className={styles.siteShot}>
              <div className={styles.frame}>
                <img src={screen.image} alt={screen.name} loading="lazy" />
              </div>
              <figcaption>{screen.name}</figcaption>
            </figure>
          ))}
        </>
      )}

      {wideScreens && (
        <div className={styles.wide}>
          {wideScreens.map((screen) => (
            <figure key={screen.image} className={styles.wideShot}>
              <div className={styles.frame}>
                <img src={screen.image} alt={screen.name} loading="lazy" />
              </div>
              <figcaption>{screen.name}</figcaption>
            </figure>
          ))}
        </div>
      )}

      {appScreens && (
        <>
          {hasBothKinds && <h3 className={styles.groupTitle}>האפליקציה</h3>}
          <div className={styles.phones}>
            {appScreens.map((screen) => (
              <figure key={screen.image} className={styles.phoneShot}>
                <div className={styles.frame}>
                  <img src={screen.image} alt={screen.name} loading="lazy" />
                </div>
                <figcaption>{screen.name}</figcaption>
              </figure>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
