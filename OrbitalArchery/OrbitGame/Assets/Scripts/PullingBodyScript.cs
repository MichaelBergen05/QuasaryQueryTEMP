using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class PullingBodyScript : MonoBehaviour
{
    public float mass = 8000f;
    public float G = 0.05f;
    public float rotationSpeed = 7f;
    public GameObject pendText;
    public GameObject goneText;
    public GameObject iceText;
    public GameObject meltText;
   
    public AudioClip impact;

    public void Attract(Rigidbody body)
    {
        Vector3 direction = transform.position - body.position;
        float distance = direction.magnitude;

        float forceMagnitude = G * (mass * body.mass) / (distance * distance);
        Vector3 force = direction.normalized * forceMagnitude;

        body.AddForce(force);
    }

    void Update()
    {
        transform.Rotate(Vector3.up * -rotationSpeed * Time.deltaTime, Space.Self);
    }

    public void GoMyScarab()
    {
        mass = 0;
    }

    void OnTriggerEnter(Collider other)
    {
        if(other.CompareTag("Planet"))
        {
            pendText.SetActive(false);
            iceText.SetActive(false);
            meltText.SetActive(false);
            goneText.SetActive(true);

            
            AudioSource.PlayClipAtPoint(impact, Camera.main.transform.position);

            Destroy(other.transform.parent.gameObject);
        }
    }
}

/*public class DataReceiver : MonoBehaviour
{
    public void ReceiveString(string data)
    {
        Debug.Log("Received: " + data);
    }
}*/