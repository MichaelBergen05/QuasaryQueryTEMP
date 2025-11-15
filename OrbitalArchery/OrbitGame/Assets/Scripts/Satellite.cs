/*using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class Satellite : MonoBehaviour
{
    [Header("Dynamic")]
    public GameObject launchPoint;
    public Vector3 launchPos;
    public GameObject satellite;
    public bool aimingMode;
    public Gravity gravityScript;
    

    void Awake()
    {
        gravityScript = GetComponent<Gravity>();
        Transform launchPointTrans = transform.Find("LaunchPoint");
        launchPoint = launchPointTrans.gameObject;
        launchPoint.SetActive(false);
        launchPos = launchPointTrans.position;
    }

    // Update is called once per frame
    void Update()
    {
        
    }

    private void OnMouseEnter()
    {
        launchPoint.SetActive(true);
    }
    private void OnMouseExit()
    {
        launchPoint.SetActive(false);
    }

    private void OnMouseDown()
    {
        aimingMode = true;

        satellite = this.gameObject;

        //satellite.transform.position = launchPos;

        satellite.GetComponent<Rigidbody>().isKinematic = false;

        gravityScript.StartNow();
    }
}
*/