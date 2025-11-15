using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class CameraFollow : MonoBehaviour
{
    public Transform sun;
    public Transform planet;
    public LineRenderer orbitTrail;

    public float padding = 2f;     // Extra space on screen
    public float smoothSpeed = 3f; // Camera smoothing


    void Start()
    {
        orbitTrail = planet.GetComponent<LineRenderer>();
    }

    void LateUpdate()
    {
        if (sun == null || planet == null || orbitTrail == null) return;

        // Compute bounds
        Bounds bounds = new Bounds(sun.position, Vector3.zero);
        bounds.Encapsulate(planet.position);

        // Include orbit trail
        for (int i = 0; i < orbitTrail.positionCount; i++)
            bounds.Encapsulate(orbitTrail.GetPosition(i));

        Vector3 center = bounds.center;
        float radius = bounds.extents.magnitude + padding;

        // Calculate distance needed for perspective
        float distance = radius / Mathf.Sin(Mathf.Deg2Rad * (Camera.main.fieldOfView / 2));

        // Position camera ***above** center (top-down assumption)
        Vector3 desiredPosition = center + transform.forward * -distance;

        // Smooth movement
        transform.position = Vector3.Lerp(transform.position, desiredPosition, Time.deltaTime * smoothSpeed);

        // Always look at center
        transform.LookAt(center);
    }
}
